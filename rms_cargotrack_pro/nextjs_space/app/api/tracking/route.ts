
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const trackingCode = searchParams.get('code');

    if (!trackingCode) {
      return NextResponse.json(
        { 
          error: 'Missing tracking code',
          message: 'Please provide a tracking code parameter (?code=RMS001234567)' 
        },
        { status: 400 }
      );
    }

    // Find cargo with all related data
    const cargo = await prisma.cargo.findUnique({
      where: { trackingCode: trackingCode.toUpperCase() },
      include: {
        trackingEvents: {
          orderBy: { timestamp: 'desc' }
        },
        locations: {
          orderBy: { timestamp: 'desc' },
          take: 20 // Last 20 location points
        }
      }
    });

    if (!cargo) {
      return NextResponse.json(
        { 
          error: 'Cargo not found',
          message: `No cargo found with tracking code: ${trackingCode}` 
        },
        { status: 404 }
      );
    }

    // Calculate delivery progress
    const totalEvents = cargo.trackingEvents?.length || 0;
    const deliveredEvents = cargo.trackingEvents?.filter(e => 
      ['DELIVERED', 'OUT_FOR_DELIVERY'].includes(e.eventType)
    )?.length || 0;
    
    const progress = Math.min((deliveredEvents / Math.max(totalEvents, 1)) * 100, 100);

    // Format response data
    const responseData = {
      success: true,
      data: {
        // Basic cargo info
        id: cargo.id,
        trackingCode: cargo.trackingCode,
        title: cargo.title,
        description: cargo.description,
        weight: cargo.weight,
        dimensions: cargo.dimensions,
        value: cargo.value,

        // Status and location
        status: cargo.status,
        currentLocation: cargo.currentLocation,
        currentCoordinates: cargo.currentLat && cargo.currentLng ? {
          latitude: cargo.currentLat,
          longitude: cargo.currentLng
        } : null,

        // Route information
        origin: {
          city: cargo.originCity,
          country: cargo.originCountry,
          address: cargo.originAddress
        },
        destination: {
          city: cargo.destinationCity,
          country: cargo.destinationCountry,
          address: cargo.destinationAddress
        },

        // Dates and timing
        createdAt: cargo.createdAt.toISOString(),
        updatedAt: cargo.updatedAt.toISOString(),
        estimatedDelivery: cargo.estimatedDelivery?.toISOString() || null,
        actualPickupAt: cargo.actualPickupAt?.toISOString() || null,
        actualDeliveryAt: cargo.actualDeliveryAt?.toISOString() || null,

        // Customer information
        sender: {
          name: cargo.senderName,
          phone: cargo.senderPhone
        },
        receiver: {
          name: cargo.receiverName,
          phone: cargo.receiverPhone
        },

        // Cargo details
        cargoType: cargo.cargoType,
        vehicleType: cargo.vehicleType,
        priority: cargo.priority,
        isFragile: cargo.isFragile,
        requiresCooling: cargo.requiresCooling,

        // Driver and vehicle info
        driver: {
          name: cargo.driverName,
          phone: cargo.driverPhone
        },
        vehicle: {
          plate: cargo.vehiclePlate
        },

        // Progress calculation
        deliveryProgress: Math.round(progress),

        // Tracking events
        events: cargo.trackingEvents?.map(event => ({
          id: event.id,
          type: event.eventType,
          title: event.title,
          description: event.description,
          location: event.location,
          coordinates: event.latitude && event.longitude ? {
            latitude: event.latitude,
            longitude: event.longitude
          } : null,
          timestamp: event.timestamp.toISOString(),
          createdAt: event.createdAt.toISOString()
        })) || [],

        // Location history (route)
        locationHistory: cargo.locations?.map(location => ({
          id: location.id,
          coordinates: {
            latitude: location.latitude,
            longitude: location.longitude
          },
          address: location.address,
          city: location.city,
          country: location.country,
          timestamp: location.timestamp.toISOString(),
          speed: location.speed,
          heading: location.heading
        })) || []
      },
      timestamp: new Date().toISOString()
    };

    return NextResponse.json(responseData);

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: 'An unexpected error occurred while fetching tracking data' 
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
