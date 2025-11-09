
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const lat = searchParams.get('lat');
    const lng = searchParams.get('lng');
    const radiusStr = searchParams.get('radius') || '50'; // Default 50km radius

    if (!lat || !lng) {
      return NextResponse.json(
        { 
          error: 'Missing coordinates',
          message: 'Please provide both lat and lng parameters (?lat=40.7128&lng=-74.0060)' 
        },
        { status: 400 }
      );
    }

    const latitude = parseFloat(lat);
    const longitude = parseFloat(lng);
    const radius = parseFloat(radiusStr);

    if (isNaN(latitude) || isNaN(longitude) || isNaN(radius)) {
      return NextResponse.json(
        { 
          error: 'Invalid coordinates',
          message: 'Latitude, longitude, and radius must be valid numbers' 
        },
        { status: 400 }
      );
    }

    // Validate coordinate ranges
    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
      return NextResponse.json(
        { 
          error: 'Invalid coordinate range',
          message: 'Latitude must be between -90 and 90, longitude between -180 and 180' 
        },
        { status: 400 }
      );
    }

    // Calculate bounding box for initial filtering (approximation)
    const earthRadius = 6371; // km
    const latDelta = radius / earthRadius * (180 / Math.PI);
    const lngDelta = radius / (earthRadius * Math.cos(latitude * Math.PI / 180)) * (180 / Math.PI);

    const minLat = latitude - latDelta;
    const maxLat = latitude + latDelta;
    const minLng = longitude - lngDelta;
    const maxLng = longitude + lngDelta;

    // Find cargos within bounding box
    const nearbyCargos = await prisma.cargo.findMany({
      where: {
        currentLat: {
          gte: minLat,
          lte: maxLat
        },
        currentLng: {
          gte: minLng,
          lte: maxLng
        },
        NOT: {
          status: 'DELIVERED' // Exclude delivered packages
        }
      },
      include: {
        trackingEvents: {
          orderBy: { timestamp: 'desc' },
          take: 1 // Latest event only
        }
      }
    });

    // Filter by exact distance and format response
    const results = nearbyCargos
      .map(cargo => {
        if (!cargo.currentLat || !cargo.currentLng) return null;

        // Calculate precise distance using Haversine formula
        const R = 6371; // Earth's radius in km
        const dLat = (cargo.currentLat - latitude) * Math.PI / 180;
        const dLon = (cargo.currentLng - longitude) * Math.PI / 180;
        const a = 
          Math.sin(dLat/2) * Math.sin(dLat/2) +
          Math.cos(latitude * Math.PI / 180) * Math.cos(cargo.currentLat * Math.PI / 180) *
          Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        const distance = R * c;

        if (distance > radius) return null;

        return {
          trackingCode: cargo.trackingCode,
          title: cargo.title,
          description: cargo.description,
          status: cargo.status,
          currentLocation: cargo.currentLocation,
          coordinates: {
            latitude: cargo.currentLat,
            longitude: cargo.currentLng
          },
          distance: Math.round(distance * 100) / 100, // Round to 2 decimal places
          
          // Route info
          origin: {
            city: cargo.originCity,
            country: cargo.originCountry
          },
          destination: {
            city: cargo.destinationCity,
            country: cargo.destinationCountry
          },

          // Cargo details
          cargoType: cargo.cargoType,
          vehicleType: cargo.vehicleType,
          priority: cargo.priority,
          weight: cargo.weight,
          value: cargo.value,

          // Driver info
          driverName: cargo.driverName,
          vehiclePlate: cargo.vehiclePlate,

          // Timing
          estimatedDelivery: cargo.estimatedDelivery?.toISOString() || null,
          
          // Latest event
          latestEvent: cargo.trackingEvents?.[0] ? {
            type: cargo.trackingEvents[0].eventType,
            title: cargo.trackingEvents[0].title,
            location: cargo.trackingEvents[0].location,
            timestamp: cargo.trackingEvents[0].timestamp.toISOString()
          } : null
        };
      })
      .filter(cargo => cargo !== null)
      .sort((a, b) => (a?.distance || 0) - (b?.distance || 0)); // Sort by distance

    const responseData = {
      success: true,
      data: {
        searchCenter: {
          latitude,
          longitude
        },
        searchRadius: radius,
        totalFound: results.length,
        cargos: results
      },
      timestamp: new Date().toISOString()
    };

    return NextResponse.json(responseData);

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: 'An unexpected error occurred while searching for nearby cargos' 
      },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

// OPTIONS method for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
