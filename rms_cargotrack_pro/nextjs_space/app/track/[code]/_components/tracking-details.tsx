
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StatusBadge, type CargoStatus, getStatusProgress } from '@/components/shared/status-badge';
import { TrackingTimeline } from '@/components/cargo/tracking-timeline';
import { CargoMap } from '@/components/maps/cargo-map';
import {
  Package,
  MapPin,
  Calendar,
  User,
  Phone,
  Weight,
  DollarSign,
  Truck,
  Clock,
  Share,
  Printer,
  RefreshCw,
  ArrowLeft,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { format } from 'date-fns';
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

interface CargoData {
  id: string;
  trackingCode: string;
  title: string;
  description?: string | null;
  weight?: number | null;
  dimensions?: string | null;
  value?: number | null;
  status: CargoStatus;
  currentLat?: number | null;
  currentLng?: number | null;
  currentLocation?: string | null;
  originCity: string;
  originCountry: string;
  originAddress?: string | null;
  destinationCity: string;
  destinationCountry: string;
  destinationAddress?: string | null;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery?: string | null;
  actualPickupAt?: string | null;
  actualDeliveryAt?: string | null;
  senderName: string;
  senderPhone?: string | null;
  receiverName: string;
  receiverPhone?: string | null;
  cargoType: string;
  vehicleType: string;
  driverName?: string | null;
  driverPhone?: string | null;
  vehiclePlate?: string | null;
  priority: string;
  isFragile: boolean;
  requiresCooling: boolean;
  trackingEvents: any[];
  locations: any[];
}

interface TrackingDetailsProps {
  cargo: CargoData;
}

export function TrackingDetails({ cargo }: TrackingDetailsProps) {
  const { toast } = useToast();
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  
  const progress = getStatusProgress(cargo.status);
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Track ${cargo.trackingCode}`,
          text: `Track shipment: ${cargo.title}`,
          url: window.location.href,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href);
        toast({
          title: "Link Copied",
          description: "Tracking link copied to clipboard",
        });
      } catch (error) {
        console.error('Error copying to clipboard:', error);
      }
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      // Simulate refresh with slight delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      window.location.reload();
    } catch (error) {
      console.error('Error refreshing:', error);
    } finally {
      setIsRefreshing(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to Search
              </Link>
            </Button>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">{cargo.title}</h1>
          <div className="flex items-center space-x-4">
            <p className="text-lg font-mono text-muted-foreground">{cargo.trackingCode}</p>
            <StatusBadge status={cargo.status} />
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="no-print"
          >
            <RefreshCw className={`h-4 w-4 mr-1 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleShare}
            className="no-print"
          >
            <Share className="h-4 w-4 mr-1" />
            Share
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrint}
            className="no-print"
          >
            <Printer className="h-4 w-4 mr-1" />
            Print
          </Button>
        </div>
      </div>

      {/* Status Overview */}
      <Card className="bg-gradient-to-r from-primary/5 to-accent/5">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Current Status */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Package className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-gray-900">Current Status</h3>
              </div>
              <div className="space-y-2">
                <StatusBadge status={cargo.status} showIcon={false} className="text-sm" />
                {cargo.currentLocation && (
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{cargo.currentLocation}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Progress */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-gray-900">Delivery Progress</h3>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span className="font-medium">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </div>

            {/* ETA */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-gray-900">Estimated Delivery</h3>
              </div>
              {cargo.estimatedDelivery ? (
                <div className="space-y-1">
                  <div className="text-sm font-medium">
                    {format(new Date(cargo.estimatedDelivery), 'MMM dd, yyyy')}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {format(new Date(cargo.estimatedDelivery), 'HH:mm')}
                  </div>
                </div>
              ) : (
                <div className="text-sm text-muted-foreground">TBD</div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Details */}
        <div className="lg:col-span-1 space-y-6">
          {/* Shipment Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                Shipment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cargo.description && (
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-1">Description</h4>
                  <p className="text-sm text-muted-foreground">{cargo.description}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                {cargo.weight && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-1">Weight</h4>
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <Weight className="h-4 w-4" />
                      <span>{cargo.weight} kg</span>
                    </div>
                  </div>
                )}

                {cargo.dimensions && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-1">Dimensions</h4>
                    <p className="text-sm text-muted-foreground">{cargo.dimensions}</p>
                  </div>
                )}

                {cargo.value && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-1">Value</h4>
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <DollarSign className="h-4 w-4" />
                      <span>{formatCurrency(cargo.value)}</span>
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-1">Priority</h4>
                  <Badge variant="outline" className="text-xs">
                    {cargo.priority}
                  </Badge>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {cargo.isFragile && (
                  <Badge variant="secondary" className="text-xs">
                    <AlertTriangle className="h-3 w-3 mr-1" />
                    Fragile
                  </Badge>
                )}
                {cargo.requiresCooling && (
                  <Badge variant="secondary" className="text-xs">
                    <RefreshCw className="h-3 w-3 mr-1" />
                    Temperature Controlled
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Route Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Route Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">From</h4>
                    <p className="text-sm text-muted-foreground">{cargo.originCity}, {cargo.originCountry}</p>
                    {cargo.originAddress && (
                      <p className="text-xs text-muted-foreground mt-1">{cargo.originAddress}</p>
                    )}
                  </div>
                  <div className="w-3 h-3 rounded-full bg-primary"></div>
                </div>

                <div className="flex items-center justify-between p-3 bg-accent/5 rounded-lg">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">To</h4>
                    <p className="text-sm text-muted-foreground">{cargo.destinationCity}, {cargo.destinationCountry}</p>
                    {cargo.destinationAddress && (
                      <p className="text-xs text-muted-foreground mt-1">{cargo.destinationAddress}</p>
                    )}
                  </div>
                  <div className="w-3 h-3 rounded-full bg-accent"></div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vehicle & Driver */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-primary" />
                Vehicle & Driver
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-1">Vehicle Type</h4>
                <p className="text-sm text-muted-foreground">{cargo.vehicleType.replace('_', ' ')}</p>
              </div>

              {cargo.vehiclePlate && (
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-1">Vehicle Plate</h4>
                  <Badge variant="outline" className="font-mono">
                    {cargo.vehiclePlate}
                  </Badge>
                </div>
              )}

              {cargo.driverName && (
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-1">Driver</h4>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <User className="h-4 w-4" />
                    <span>{cargo.driverName}</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Customer Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                Customer Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-2">Sender</h4>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{cargo.senderName}</p>
                  {cargo.senderPhone && (
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <Phone className="h-3 w-3" />
                      <span>{cargo.senderPhone}</span>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-2">Receiver</h4>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{cargo.receiverName}</p>
                  {cargo.receiverPhone && (
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <Phone className="h-3 w-3" />
                      <span>{cargo.receiverPhone}</span>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Map and Timeline */}
        <div className="lg:col-span-2 space-y-6">
          {/* Interactive Map */}
          <CargoMap
            origin={{ city: cargo.originCity, country: cargo.originCountry }}
            destination={{ city: cargo.destinationCity, country: cargo.destinationCountry }}
            currentLocation={cargo.currentLat && cargo.currentLng ? {
              latitude: cargo.currentLat,
              longitude: cargo.currentLng
            } : undefined}
            locationHistory={cargo.locations}
            status={cargo.status}
          />

          {/* Tracking Timeline */}
          <TrackingTimeline events={cargo.trackingEvents} />
        </div>
      </div>
    </div>
  );
}
