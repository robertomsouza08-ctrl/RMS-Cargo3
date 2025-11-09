
import { Suspense } from 'react';
import { PrismaClient } from '@prisma/client';
import { Header } from '@/components/shared/header';
import { CargoCard } from '@/components/cargo/cargo-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SearchBar } from '@/components/shared/search-bar';
import { ShipmentsClient } from './_components/shipments-client';
import {
  Package,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertTriangle,
  Truck
} from 'lucide-react';

export const dynamic = "force-dynamic";

const prisma = new PrismaClient();

async function getShipmentsData() {
  try {
    const cargos = await prisma.cargo.findMany({
      include: {
        trackingEvents: {
          orderBy: { timestamp: 'desc' },
          take: 1 // Latest event only
        }
      },
      orderBy: {
        updatedAt: 'desc'
      }
    });

    // Get statistics
    const totalShipments = await prisma.cargo.count();
    const inTransitCount = await prisma.cargo.count({
      where: { status: { in: ['IN_TRANSIT', 'OUT_FOR_DELIVERY'] } }
    });
    const deliveredCount = await prisma.cargo.count({
      where: { status: 'DELIVERED' }
    });
    const delayedCount = await prisma.cargo.count({
      where: { status: { in: ['DELAYED', 'EXCEPTION'] } }
    });

    return {
      cargos: cargos.map(cargo => ({
        ...cargo,
        createdAt: cargo.createdAt.toISOString(),
        updatedAt: cargo.updatedAt.toISOString(),
        estimatedDelivery: cargo.estimatedDelivery?.toISOString() || null,
        actualPickupAt: cargo.actualPickupAt?.toISOString() || null,
        actualDeliveryAt: cargo.actualDeliveryAt?.toISOString() || null,
        trackingEvents: cargo.trackingEvents.map(event => ({
          ...event,
          timestamp: event.timestamp.toISOString(),
          createdAt: event.createdAt.toISOString()
        }))
      })),
      stats: {
        total: totalShipments,
        inTransit: inTransitCount,
        delivered: deliveredCount,
        delayed: delayedCount
      }
    };
  } catch (error) {
    console.error('Error fetching shipments data:', error);
    return {
      cargos: [],
      stats: { total: 0, inTransit: 0, delivered: 0, delayed: 0 }
    };
  } finally {
    await prisma.$disconnect();
  }
}

export default async function ShipmentsPage() {
  const data = await getShipmentsData();

  const statCards = [
    {
      title: 'Total Shipments',
      value: data.stats.total,
      icon: Package,
      color: 'text-blue-600 bg-blue-50'
    },
    {
      title: 'In Transit',
      value: data.stats.inTransit,
      icon: Truck,
      color: 'text-orange-600 bg-orange-50'
    },
    {
      title: 'Delivered',
      value: data.stats.delivered,
      icon: CheckCircle,
      color: 'text-green-600 bg-green-50'
    },
    {
      title: 'Delayed/Issues',
      value: data.stats.delayed,
      icon: AlertTriangle,
      color: 'text-red-600 bg-red-50'
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto max-w-7xl px-4 py-8">
        <div className="space-y-8">
          {/* Page Header */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Package className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold text-gray-900">All Shipments</h1>
            </div>
            <p className="text-muted-foreground">
              Monitor and track all active shipments across your logistics network.
            </p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {statCards.map((stat, index) => (
              <Card key={stat.title} className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className={`w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.title}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Client-side Components */}
          <Suspense fallback={<div className="text-center py-8">Loading shipments...</div>}>
            <ShipmentsClient initialCargos={data.cargos} />
          </Suspense>
        </div>
      </main>
    </div>
  );
}

export const metadata = {
  title: 'All Shipments - RMS CargoTrack Pro',
  description: 'View and monitor all active shipments in the RMS CargoTrack Pro system.',
};
