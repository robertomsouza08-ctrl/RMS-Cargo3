
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Navigation, Truck, AlertCircle } from 'lucide-react';

interface MapLocation {
  latitude: number;
  longitude: number;
  address?: string;
  timestamp: string;
}

interface CargoMapProps {
  origin: {
    city: string;
    country: string;
  };
  destination: {
    city: string;
    country: string;
  };
  currentLocation?: {
    latitude: number;
    longitude: number;
  };
  locationHistory?: MapLocation[];
  status: string;
  className?: string;
}

export function CargoMap({
  origin,
  destination,
  currentLocation,
  locationHistory = [],
  status,
  className = ''
}: CargoMapProps) {
  // Since we don't have a real map integration in this demo,
  // we'll create a stylized route visualization
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'DELIVERED':
        return 'text-green-600 bg-green-50';
      case 'IN_TRANSIT':
      case 'OUT_FOR_DELIVERY':
        return 'text-blue-600 bg-blue-50';
      case 'DELAYED':
        return 'text-orange-600 bg-orange-50';
      case 'EXCEPTION':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  // Calculate a simple progress percentage based on status
  const getProgressPercentage = (status: string) => {
    switch (status) {
      case 'CREATED':
        return 5;
      case 'PICKED_UP':
        return 15;
      case 'IN_TRANSIT':
        return 60;
      case 'OUT_FOR_DELIVERY':
        return 90;
      case 'DELIVERED':
        return 100;
      case 'DELAYED':
        return 40;
      case 'EXCEPTION':
        return 30;
      default:
        return 10;
    }
  };

  const progress = getProgressPercentage(status);

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Navigation className="h-5 w-5 text-primary" />
            Live Route Tracking
          </div>
          <Badge className={getStatusColor(status)}>
            {status.replace('_', ' ')}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Route Visualization */}
        <div className="relative bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 mb-6">
          <div className="relative h-40">
            {/* Route Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-300 rounded-full transform -translate-y-1/2">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Origin Point */}
            <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-2">
              <div className="w-6 h-6 bg-primary rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
              <div className="absolute -bottom-8 -left-4 text-center min-w-max">
                <p className="text-xs font-semibold text-gray-900">{origin.city}</p>
                <p className="text-xs text-muted-foreground">{origin.country}</p>
              </div>
            </div>

            {/* Current Position (if in transit) */}
            {(status === 'IN_TRANSIT' || status === 'OUT_FOR_DELIVERY') && currentLocation && (
              <div 
                className="absolute top-1/2 transform -translate-y-1/2 -translate-x-2"
                style={{ left: `${progress}%` }}
              >
                <div className="relative">
                  <div className="w-5 h-5 bg-accent rounded-full border-3 border-white shadow-lg animate-pulse-soft">
                    <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-75" />
                  </div>
                  <Truck className="absolute -top-6 -left-2 h-4 w-4 text-accent" />
                </div>
              </div>
            )}

            {/* Destination Point */}
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-2">
              <div className={`w-6 h-6 rounded-full border-4 border-white shadow-lg flex items-center justify-center ${
                status === 'DELIVERED' ? 'bg-green-500' : 'bg-gray-300'
              }`}>
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
              <div className="absolute -bottom-8 -right-4 text-center min-w-max">
                <p className="text-xs font-semibold text-gray-900">{destination.city}</p>
                <p className="text-xs text-muted-foreground">{destination.country}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Current Location Info */}
        {currentLocation && (
          <div className="bg-white border rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-semibold text-gray-900">Current Location</h4>
              <Badge variant="outline" className="text-xs">
                Live Update
              </Badge>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-accent" />
              <span>
                {currentLocation.latitude.toFixed(4)}, {currentLocation.longitude.toFixed(4)}
              </span>
            </div>
          </div>
        )}

        {/* Route Statistics */}
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="bg-primary/5 rounded-lg p-3">
            <div className="text-lg font-bold text-primary">{progress}%</div>
            <div className="text-xs text-muted-foreground">Progress</div>
          </div>
          <div className="bg-accent/5 rounded-lg p-3">
            <div className="text-lg font-bold text-accent">{locationHistory.length}</div>
            <div className="text-xs text-muted-foreground">Checkpoints</div>
          </div>
        </div>

        {/* Location History Preview */}
        {locationHistory.length > 0 && (
          <div className="mt-4 pt-4 border-t">
            <h5 className="text-sm font-semibold text-gray-900 mb-2">Recent Locations</h5>
            <div className="space-y-2">
              {locationHistory.slice(0, 3).map((location, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-3 w-3 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      {location.address || `${location.latitude.toFixed(2)}, ${location.longitude.toFixed(2)}`}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {new Date(location.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Map Integration Notice */}
        <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center space-x-2">
            <AlertCircle className="h-4 w-4 text-blue-600" />
            <div className="text-sm">
              <span className="font-medium text-blue-900">Interactive Map</span>
              <p className="text-blue-700">
                Full interactive map with real-time positioning available in production.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
