
'use client';

import React from 'react';
import Link from 'next/link';
import { PrismaClient } from '@prisma/client';
import { CargoCard } from '@/components/cargo/cargo-card';
import { Button } from '@/components/ui/button';
import { Truck, ArrowRight } from 'lucide-react';

// This will be populated on the server side
interface FeaturedShipmentsProps {
  shipments?: any[];
}

export function FeaturedShipments({ shipments = [] }: FeaturedShipmentsProps) {
  // Sample featured shipments for demo
  const [featuredShipments, setFeaturedShipments] = React.useState([
    {
      id: '1',
      trackingCode: 'RMS001234567',
      title: 'Electronics Shipment - Apple iPhones',
      description: '250 units of iPhone 15 Pro Max for retail distribution',
      status: 'IN_TRANSIT' as const,
      currentLocation: 'En route to New York',
      weight: 156.5,
      value: 312500,
      originCity: 'Shanghai',
      originCountry: 'China',
      destinationCity: 'New York',
      destinationCountry: 'USA',
      estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      senderName: 'Apple Supply Chain Asia',
      receiverName: 'TechMart Distribution Center',
      cargoType: 'ELECTRONICS',
      vehicleType: 'CONTAINER_SHIP',
      priority: 'HIGH',
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: '2',
      trackingCode: 'RMS002567891',
      title: 'Pharmaceutical Supplies',
      description: 'Temperature-controlled medical supplies and vaccines',
      status: 'OUT_FOR_DELIVERY' as const,
      currentLocation: 'Dubai Medical Center - Final delivery',
      weight: 89.3,
      value: 45000,
      originCity: 'Berlin',
      originCountry: 'Germany',
      destinationCity: 'Dubai',
      destinationCountry: 'UAE',
      estimatedDelivery: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
      senderName: 'MedSupply Europe GmbH',
      receiverName: 'Dubai Medical Center',
      cargoType: 'PHARMACEUTICAL',
      vehicleType: 'TRUCK',
      priority: 'URGENT',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    }
  ]);

  return (
    <div className="container mx-auto max-w-7xl px-4">
      <div className="text-center mb-12">
        <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
          <Truck className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-primary">Live Tracking</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Featured Shipments
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Watch real shipments moving across the globe in our live tracking system.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {featuredShipments.map((shipment, index) => (
          <div 
            key={shipment.id} 
            className="animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <CargoCard cargo={shipment} showDetails={true} />
          </div>
        ))}
      </div>

      <div className="text-center">
        <Button asChild size="lg" className="px-8">
          <Link href="/shipments">
            View All Shipments
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
