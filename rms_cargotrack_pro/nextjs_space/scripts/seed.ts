
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Helper function to create random dates
function createDate(daysAgo: number, hoursOffset = 0): Date {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(date.getHours() + hoursOffset);
  return date;
}

// Major cities with coordinates for realistic routes
const cities: { [key: string]: { lat: number; lng: number; country: string } } = {
  'New York': { lat: 40.7128, lng: -74.0060, country: 'USA' },
  'Los Angeles': { lat: 34.0522, lng: -118.2437, country: 'USA' },
  'Chicago': { lat: 41.8781, lng: -87.6298, country: 'USA' },
  'Miami': { lat: 25.7617, lng: -80.1918, country: 'USA' },
  'London': { lat: 51.5074, lng: -0.1278, country: 'UK' },
  'Paris': { lat: 48.8566, lng: 2.3522, country: 'France' },
  'Berlin': { lat: 52.5200, lng: 13.4050, country: 'Germany' },
  'Tokyo': { lat: 35.6762, lng: 139.6503, country: 'Japan' },
  'Shanghai': { lat: 31.2304, lng: 121.4737, country: 'China' },
  'Singapore': { lat: 1.3521, lng: 103.8198, country: 'Singapore' },
  'Dubai': { lat: 25.2048, lng: 55.2708, country: 'UAE' },
  'São Paulo': { lat: -23.5505, lng: -46.6333, country: 'Brazil' }
};

async function main() {
  console.log('Seeding RMS CargoTrack Pro database...');

  // Clear existing data
  await prisma.locationHistory.deleteMany();
  await prisma.trackingEvent.deleteMany();
  await prisma.cargo.deleteMany();

  // Create comprehensive cargo data
  const cargoData = [
    {
      trackingCode: 'RMS001234567',
      title: 'Electronics Shipment - Apple iPhones',
      description: '250 units of iPhone 15 Pro Max for retail distribution',
      weight: 156.5,
      dimensions: '120x80x60 cm',
      value: 312500,
      origin: 'Shanghai',
      destination: 'New York',
      status: 'IN_TRANSIT' as const,
      cargoType: 'ELECTRONICS' as const,
      vehicleType: 'CONTAINER_SHIP' as const,
      priority: 'HIGH' as const,
      senderName: 'Apple Supply Chain Asia',
      receiverName: 'TechMart Distribution Center',
      driverName: 'Captain Martinez',
      vehiclePlate: 'EVER-GIVEN-2',
      currentProgress: 0.65 as number,
      isFragile: true
    },
    {
      trackingCode: 'RMS002567891',
      title: 'Pharmaceutical Supplies',
      description: 'Temperature-controlled medical supplies and vaccines',
      weight: 89.3,
      dimensions: '100x60x40 cm',
      value: 45000,
      origin: 'Berlin',
      destination: 'Dubai',
      status: 'OUT_FOR_DELIVERY' as const,
      cargoType: 'PHARMACEUTICAL' as const,
      vehicleType: 'TRUCK' as const,
      priority: 'URGENT' as const,
      senderName: 'MedSupply Europe GmbH',
      receiverName: 'Dubai Medical Center',
      driverName: 'Ahmed Al-Rashid',
      vehiclePlate: 'DXB-8847',
      currentProgress: 0.95 as number,
      requiresCooling: true
    },
    {
      trackingCode: 'RMS003891234',
      title: 'Fashion Garments',
      description: 'Summer collection for luxury retail chain',
      weight: 234.7,
      dimensions: '150x100x80 cm',
      value: 78900,
      origin: 'Paris',
      destination: 'Miami',
      status: 'DELIVERED' as const,
      cargoType: 'TEXTILES' as const,
      vehicleType: 'CARGO_PLANE' as const,
      priority: 'NORMAL' as const,
      senderName: 'Haute Couture Paris',
      receiverName: 'Miami Fashion District',
      driverName: 'Captain Rodriguez',
      vehiclePlate: 'AF-7854',
      currentProgress: 1.0 as number
    },
    {
      trackingCode: 'RMS004123789',
      title: 'Automotive Parts',
      description: 'BMW engine components for assembly plant',
      weight: 567.2,
      dimensions: '200x120x90 cm',
      value: 125000,
      origin: 'Berlin',
      destination: 'São Paulo',
      status: 'DELAYED' as const,
      cargoType: 'AUTOMOTIVE' as const,
      vehicleType: 'CONTAINER_SHIP' as const,
      priority: 'HIGH' as const,
      senderName: 'BMW Manufacturing',
      receiverName: 'BMW Brazil Assembly',
      driverName: 'Captain Silva',
      vehiclePlate: 'MSC-LUCIA',
      currentProgress: 0.4 as number
    },
    {
      trackingCode: 'RMS005456123',
      title: 'Industrial Machinery',
      description: 'CNC milling machine for manufacturing facility',
      weight: 2150.0,
      dimensions: '300x200x180 cm',
      value: 450000,
      origin: 'Tokyo',
      destination: 'Chicago',
      status: 'IN_TRANSIT' as const,
      cargoType: 'MACHINERY' as const,
      vehicleType: 'CARGO_PLANE' as const,
      priority: 'NORMAL' as const,
      senderName: 'Yamaha Industrial',
      receiverName: 'MidWest Manufacturing Corp',
      driverName: 'Captain Johnson',
      vehiclePlate: 'UA-9856'
    },
    {
      trackingCode: 'RMS006789456',
      title: 'Food & Beverage',
      description: 'Premium wine collection from French vineyards',
      weight: 445.8,
      dimensions: '180x90x70 cm',
      value: 89500,
      origin: 'Paris',
      destination: 'Singapore',
      status: 'EXCEPTION' as const,
      cargoType: 'PERISHABLE' as const,
      vehicleType: 'VAN' as const,
      priority: 'HIGH' as const,
      senderName: 'Bordeaux Vineyards Co.',
      receiverName: 'Singapore Wine Imports',
      driverName: 'Philippe Dubois',
      vehiclePlate: 'FR-4421',
      currentProgress: 0.3 as number
    },
    {
      trackingCode: 'RMS007321654',
      title: 'Legal Documents',
      description: 'Confidential legal contracts and patents',
      weight: 12.5,
      dimensions: '40x30x15 cm',
      value: 15000,
      origin: 'London',
      destination: 'New York',
      status: 'PICKED_UP' as const,
      cargoType: 'DOCUMENTS' as const,
      vehicleType: 'CARGO_PLANE' as const,
      priority: 'EXPRESS' as const,
      senderName: 'Baker & McKenzie LLP',
      receiverName: 'Sullivan & Cromwell',
      driverName: 'Express Courier Service',
      vehiclePlate: 'DHL-EXPRESS',
      currentProgress: 0.1 as number
    },
    {
      trackingCode: 'RMS008654987',
      title: 'Tech Equipment',
      description: 'Server hardware for data center deployment',
      weight: 890.4,
      dimensions: '160x100x120 cm',
      value: 235000,
      origin: 'Shanghai',
      destination: 'Los Angeles',
      status: 'OUT_FOR_DELIVERY' as const,
      cargoType: 'ELECTRONICS' as const,
      vehicleType: 'TRUCK' as const,
      priority: 'HIGH' as const,
      senderName: 'Lenovo Enterprise',
      receiverName: 'Google Data Center LA',
      driverName: 'Mike Wilson',
      vehiclePlate: 'CA-9887',
      currentProgress: 0.9 as number,
      isFragile: true
    }
  ];

  // Create cargo entries with tracking events and location history
  for (const cargo of cargoData) {
    const originCity = cities[cargo.origin];
    const destCity = cities[cargo.destination];
    
    // Calculate current position based on progress
    const progress = cargo.currentProgress || 0;
    const currentLat = originCity.lat + (destCity.lat - originCity.lat) * progress;
    const currentLng = originCity.lng + (destCity.lng - originCity.lng) * progress;

    // Create cargo record
    const createdCargo = await prisma.cargo.create({
      data: {
        trackingCode: cargo.trackingCode,
        title: cargo.title,
        description: cargo.description,
        weight: cargo.weight,
        dimensions: cargo.dimensions,
        value: cargo.value,
        originCity: cargo.origin,
        originCountry: originCity.country,
        originAddress: `${cargo.origin} Distribution Center`,
        destinationCity: cargo.destination,
        destinationCountry: destCity.country,
        destinationAddress: `${cargo.destination} Logistics Hub`,
        status: cargo.status,
        currentLat: cargo.status === 'DELIVERED' ? destCity.lat : currentLat,
        currentLng: cargo.status === 'DELIVERED' ? destCity.lng : currentLng,
        currentLocation: cargo.status === 'DELIVERED' ? cargo.destination : 
                        progress > 0.5 ? `En route to ${cargo.destination}` : 
                        `Departed from ${cargo.origin}`,
        createdAt: createDate(8),
        updatedAt: new Date(),
        estimatedDelivery: cargo.status === 'DELIVERED' ? createDate(-2) : createDate(-1),
        actualPickupAt: createDate(7),
        actualDeliveryAt: cargo.status === 'DELIVERED' ? createDate(-3) : null,
        senderName: cargo.senderName,
        senderPhone: '+1-555-0100',
        receiverName: cargo.receiverName,
        receiverPhone: '+1-555-0200',
        cargoType: cargo.cargoType,
        vehicleType: cargo.vehicleType,
        driverName: cargo.driverName,
        driverPhone: '+1-555-0300',
        vehiclePlate: cargo.vehiclePlate,
        priority: cargo.priority,
        isFragile: cargo.isFragile || false,
        requiresCooling: cargo.requiresCooling || false
      }
    });

    // Create tracking events based on status
    const events = [];
    
    // Always start with CREATED and PICKED_UP
    events.push({
      eventType: 'CREATED' as const,
      title: 'Shipment Created',
      description: 'Cargo shipment has been registered in the system',
      location: cargo.origin,
      latitude: originCity.lat,
      longitude: originCity.lng,
      timestamp: createDate(8)
    });

    events.push({
      eventType: 'PICKED_UP' as const,
      title: 'Package Picked Up',
      description: `Package collected from ${cargo.origin} facility`,
      location: cargo.origin,
      latitude: originCity.lat,
      longitude: originCity.lng,
      timestamp: createDate(7)
    });

    // Add intermediate events based on current status
    if (cargo.status !== 'PICKED_UP') {
      events.push({
        eventType: 'DEPARTED' as const,
        title: 'Departed Origin',
        description: `Shipment departed from ${cargo.origin}`,
        location: cargo.origin,
        latitude: originCity.lat,
        longitude: originCity.lng,
        timestamp: createDate(6)
      });

      events.push({
        eventType: 'IN_TRANSIT' as const,
        title: 'In Transit',
        description: 'Package is currently in transit',
        location: `En route to ${cargo.destination}`,
        latitude: currentLat,
        longitude: currentLng,
        timestamp: createDate(4)
      });
    }

    // Status-specific events
    if (cargo.status === 'OUT_FOR_DELIVERY') {
      events.push({
        eventType: 'OUT_FOR_DELIVERY' as const,
        title: 'Out for Delivery',
        description: 'Package is out for final delivery',
        location: cargo.destination,
        latitude: destCity.lat,
        longitude: destCity.lng,
        timestamp: createDate(1)
      });
    } else if (cargo.status === 'DELIVERED') {
      events.push({
        eventType: 'OUT_FOR_DELIVERY' as const,
        title: 'Out for Delivery',
        description: 'Package was out for final delivery',
        location: cargo.destination,
        latitude: destCity.lat,
        longitude: destCity.lng,
        timestamp: createDate(4)
      });

      events.push({
        eventType: 'DELIVERED' as const,
        title: 'Package Delivered',
        description: 'Package successfully delivered to recipient',
        location: cargo.destination,
        latitude: destCity.lat,
        longitude: destCity.lng,
        timestamp: createDate(3)
      });
    } else if (cargo.status === 'DELAYED') {
      events.push({
        eventType: 'DELAYED' as const,
        title: 'Shipment Delayed',
        description: 'Unexpected delay due to customs inspection',
        location: 'Customs Facility',
        latitude: currentLat,
        longitude: currentLng,
        timestamp: createDate(2)
      });
    } else if (cargo.status === 'EXCEPTION') {
      events.push({
        eventType: 'EXCEPTION' as const,
        title: 'Delivery Exception',
        description: 'Unable to deliver - recipient unavailable',
        location: cargo.destination,
        latitude: destCity.lat,
        longitude: destCity.lng,
        timestamp: createDate(1)
      });
    }

    // Create tracking events
    for (const event of events) {
      await prisma.trackingEvent.create({
        data: {
          cargoId: createdCargo.id,
          ...event
        }
      });
    }

    // Create location history (simulate route)
    const locationPoints = Math.floor(progress * 10) + 2; // 2-12 points
    for (let i = 0; i <= locationPoints; i++) {
      const progress = i / locationPoints;
      const lat = originCity.lat + (destCity.lat - originCity.lat) * progress;
      const lng = originCity.lng + (destCity.lng - originCity.lng) * progress;
      
      await prisma.locationHistory.create({
        data: {
          cargoId: createdCargo.id,
          latitude: lat + (Math.random() - 0.5) * 0.01, // Add small variance
          longitude: lng + (Math.random() - 0.5) * 0.01,
          address: progress < 0.1 ? cargo.origin :
                  progress > 0.9 ? cargo.destination :
                  'En route',
          city: progress < 0.1 ? cargo.origin :
                progress > 0.9 ? cargo.destination :
                'Transit',
          country: progress < 0.5 ? originCity.country : destCity.country,
          timestamp: createDate(7 - Math.floor(progress * 7), Math.floor(Math.random() * 24)),
          speed: 65 + Math.random() * 20, // 65-85 km/h
          heading: Math.atan2(destCity.lng - originCity.lng, destCity.lat - originCity.lat) * 180 / Math.PI
        }
      });
    }

    console.log(`✅ Created cargo: ${cargo.trackingCode} - ${cargo.title}`);
  }

  console.log('🎉 Database seeding completed successfully!');
  console.log(`📦 Created ${cargoData.length} cargo shipments with full tracking data`);
}

main()
  .catch((e) => {
    console.error('❌ Error during database seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
