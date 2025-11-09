
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { PrismaClient } from '@prisma/client';
import { Header } from '@/components/shared/header';
import { TrackingDetails } from './_components/tracking-details';
import { LoadingTracker } from './_components/loading-tracker';

export const dynamic = "force-dynamic";

const prisma = new PrismaClient();

interface TrackingPageProps {
  params: {
    code: string;
  };
}

async function getCargoData(trackingCode: string) {
  try {
    const cargo = await prisma.cargo.findUnique({
      where: { trackingCode: trackingCode.toUpperCase() },
      include: {
        trackingEvents: {
          orderBy: { timestamp: 'desc' }
        },
        locations: {
          orderBy: { timestamp: 'desc' }
        }
      }
    });

    if (!cargo) {
      return null;
    }

    // Convert dates to strings for serialization
    return {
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
      })),
      locations: cargo.locations.map(location => ({
        ...location,
        timestamp: location.timestamp.toISOString()
      }))
    };
  } catch (error) {
    console.error('Error fetching cargo data:', error);
    return null;
  } finally {
    await prisma.$disconnect();
  }
}

export default async function TrackingPage({ params }: TrackingPageProps) {
  const cargo = await getCargoData(params.code);

  if (!cargo) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto max-w-7xl px-4 py-8">
        <Suspense fallback={<LoadingTracker />}>
          <TrackingDetails cargo={cargo} />
        </Suspense>
      </main>
    </div>
  );
}

export async function generateMetadata({ params }: TrackingPageProps) {
  const cargo = await getCargoData(params.code);
  
  if (!cargo) {
    return {
      title: 'Shipment Not Found - RMS CargoTrack Pro',
      description: 'The requested shipment could not be found.'
    };
  }

  return {
    title: `Track ${cargo.trackingCode} - ${cargo.title} | RMS CargoTrack Pro`,
    description: `Track shipment ${cargo.trackingCode}: ${cargo.description || cargo.title}. Real-time updates from ${cargo.originCity} to ${cargo.destinationCity}.`,
    openGraph: {
      title: `Tracking ${cargo.trackingCode}`,
      description: `${cargo.title} - Status: ${cargo.status}`,
    }
  };
}
