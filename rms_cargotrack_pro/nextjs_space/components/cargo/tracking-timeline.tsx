
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Package,
  MapPin,
  Truck,
  Clock,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  Calendar
} from 'lucide-react';
import { format } from 'date-fns';

interface TrackingEvent {
  id: string;
  type: string;
  title: string;
  description?: string;
  location?: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
  timestamp: string;
}

interface TrackingTimelineProps {
  events: TrackingEvent[];
  className?: string;
}

const getEventIcon = (eventType: string) => {
  switch (eventType) {
    case 'CREATED':
      return Package;
    case 'PICKED_UP':
      return MapPin;
    case 'DEPARTED':
    case 'IN_TRANSIT':
      return Truck;
    case 'ARRIVED':
    case 'OUT_FOR_DELIVERY':
      return ArrowRight;
    case 'DELIVERED':
      return CheckCircle;
    case 'DELAYED':
      return Clock;
    case 'EXCEPTION':
      return AlertTriangle;
    default:
      return MapPin;
  }
};

const getEventColor = (eventType: string) => {
  switch (eventType) {
    case 'DELIVERED':
      return 'text-green-600 bg-green-50 border-green-200';
    case 'PICKED_UP':
    case 'IN_TRANSIT':
    case 'OUT_FOR_DELIVERY':
      return 'text-blue-600 bg-blue-50 border-blue-200';
    case 'DELAYED':
      return 'text-orange-600 bg-orange-50 border-orange-200';
    case 'EXCEPTION':
      return 'text-red-600 bg-red-50 border-red-200';
    default:
      return 'text-gray-600 bg-gray-50 border-gray-200';
  }
};

export function TrackingTimeline({ events, className = '' }: TrackingTimelineProps) {
  const sortedEvents = React.useMemo(() => {
    return [...events].sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }, [events]);

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-primary" />
          Tracking History
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {sortedEvents.map((event, index) => {
            const Icon = getEventIcon(event.type);
            const isLast = index === sortedEvents.length - 1;

            return (
              <div key={event.id} className="relative flex items-start space-x-4 pb-6">
                {/* Timeline line */}
                {!isLast && (
                  <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-gray-200" />
                )}

                {/* Event icon */}
                <div className={`
                  flex-shrink-0 w-12 h-12 rounded-full border-2 flex items-center justify-center
                  ${getEventColor(event.type)}
                  ${index === 0 ? 'animate-pulse-soft' : ''}
                `}>
                  <Icon className="h-5 w-5" />
                </div>

                {/* Event content */}
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h4 className="text-sm font-semibold text-gray-900">
                        {event.title}
                      </h4>
                      {event.description && (
                        <p className="text-sm text-muted-foreground">
                          {event.description}
                        </p>
                      )}
                    </div>
                    
                    <Badge variant="outline" className="text-xs ml-2">
                      {event.type?.replace('_', ' ') || 'Unknown'}
                    </Badge>
                  </div>

                  {/* Location and timestamp */}
                  <div className="space-y-1 text-sm text-muted-foreground">
                    {event.location && (
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span>{event.location}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>
                        {format(new Date(event.timestamp), 'MMM dd, yyyy • HH:mm')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {sortedEvents.length === 0 && (
          <div className="text-center py-8">
            <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-muted-foreground mb-2">
              No Tracking Events
            </h3>
            <p className="text-sm text-muted-foreground">
              Tracking events will appear here once the shipment starts moving.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
