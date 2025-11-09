
'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { StatusBadge, type CargoStatus, getStatusProgress } from '@/components/shared/status-badge';
import {
  Calendar,
  MapPin,
  Package,
  Truck,
  User,
  Phone,
  Weight,
  DollarSign,
  ArrowRight,
  Eye
} from 'lucide-react';
import { format } from 'date-fns';
import { Progress } from '@/components/ui/progress';

interface CargoCardProps {
  cargo: {
    id: string;
    trackingCode: string;
    title: string;
    description?: string | null;
    status: CargoStatus;
    currentLocation?: string | null;
    weight?: number | null;
    value?: number | null;
    originCity: string;
    originCountry: string;
    destinationCity: string;
    destinationCountry: string;
    estimatedDelivery?: string | null;
    senderName: string;
    receiverName: string;
    cargoType: string;
    vehicleType: string;
    priority: string;
    createdAt: string;
  };
  className?: string;
  showDetails?: boolean;
}

export function CargoCard({ cargo, className = '', showDetails = true }: CargoCardProps) {
  const progress = getStatusProgress(cargo.status);
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  };

  return (
    <Card className={`interactive-card hover:shadow-xl transition-all duration-300 ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              {cargo.title}
            </CardTitle>
            <p className="text-sm text-muted-foreground font-mono">
              {cargo.trackingCode}
            </p>
          </div>
          <StatusBadge status={cargo.status} />
        </div>
        
        {cargo.description && (
          <p className="text-sm text-muted-foreground mt-2">
            {cargo.description}
          </p>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Delivery Progress</span>
            <span className="font-medium">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Route Information */}
        <div className="flex items-center justify-between py-3 px-3 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-primary"></div>
            <div className="text-sm">
              <p className="font-medium">{cargo.originCity}</p>
              <p className="text-muted-foreground text-xs">{cargo.originCountry}</p>
            </div>
          </div>
          
          <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
          
          <div className="flex items-center space-x-2">
            <div className="text-sm text-right">
              <p className="font-medium">{cargo.destinationCity}</p>
              <p className="text-muted-foreground text-xs">{cargo.destinationCountry}</p>
            </div>
            <div className="w-3 h-3 rounded-full bg-accent"></div>
          </div>
        </div>

        {/* Current Location */}
        {cargo.currentLocation && (
          <div className="flex items-center space-x-2 text-sm">
            <MapPin className="h-4 w-4 text-accent" />
            <span className="font-medium">Current Location:</span>
            <span className="text-muted-foreground">{cargo.currentLocation}</span>
          </div>
        )}

        {showDetails && (
          <>
            {/* Cargo Details */}
            <div className="grid grid-cols-2 gap-4 pt-2 border-t">
              <div className="space-y-3">
                {cargo.weight && (
                  <div className="flex items-center space-x-2 text-sm">
                    <Weight className="h-4 w-4 text-muted-foreground" />
                    <span>{cargo.weight} kg</span>
                  </div>
                )}
                
                {cargo.value && (
                  <div className="flex items-center space-x-2 text-sm">
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    <span>{formatCurrency(cargo.value)}</span>
                  </div>
                )}
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <Truck className="h-4 w-4 text-muted-foreground" />
                  <span>{cargo.vehicleType.replace('_', ' ')}</span>
                </div>
                
                <Badge variant="outline" className="text-xs">
                  {cargo.priority}
                </Badge>
              </div>
            </div>

            {/* Customer Information */}
            <div className="grid grid-cols-1 gap-3 pt-3 border-t text-sm">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">From:</span>
                <span className="text-muted-foreground">{cargo.senderName}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">To:</span>
                <span className="text-muted-foreground">{cargo.receiverName}</span>
              </div>
            </div>

            {/* Estimated Delivery */}
            {cargo.estimatedDelivery && (
              <div className="flex items-center space-x-2 text-sm pt-2 border-t">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">Est. Delivery:</span>
                <span className="text-muted-foreground">
                  {format(new Date(cargo.estimatedDelivery), 'MMM dd, yyyy HH:mm')}
                </span>
              </div>
            )}
          </>
        )}

        {/* Action Button */}
        <Button asChild className="w-full mt-4">
          <Link href={`/track/${cargo.trackingCode}`}>
            <Eye className="mr-2 h-4 w-4" />
            View Full Details
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
