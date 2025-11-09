
import React from 'react';
import { Badge } from '@/components/ui/badge';
import {
  Package,
  Truck,
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
  MapPin,
  ArrowRight
} from 'lucide-react';

export type CargoStatus = 
  | 'CREATED'
  | 'PICKED_UP' 
  | 'IN_TRANSIT'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'DELAYED'
  | 'EXCEPTION'
  | 'CANCELLED'
  | 'RETURNED';

interface StatusBadgeProps {
  status: CargoStatus;
  className?: string;
  showIcon?: boolean;
}

const statusConfig = {
  CREATED: {
    label: 'Created',
    variant: 'secondary' as const,
    icon: Package,
    className: 'status-created'
  },
  PICKED_UP: {
    label: 'Picked Up',
    variant: 'default' as const,
    icon: MapPin,
    className: 'status-picked-up'
  },
  IN_TRANSIT: {
    label: 'In Transit',
    variant: 'default' as const,
    icon: Truck,
    className: 'status-in-transit'
  },
  OUT_FOR_DELIVERY: {
    label: 'Out for Delivery',
    variant: 'default' as const,
    icon: ArrowRight,
    className: 'status-out-for-delivery'
  },
  DELIVERED: {
    label: 'Delivered',
    variant: 'default' as const,
    icon: CheckCircle,
    className: 'status-delivered'
  },
  DELAYED: {
    label: 'Delayed',
    variant: 'secondary' as const,
    icon: Clock,
    className: 'status-delayed'
  },
  EXCEPTION: {
    label: 'Exception',
    variant: 'destructive' as const,
    icon: AlertTriangle,
    className: 'status-exception'
  },
  CANCELLED: {
    label: 'Cancelled',
    variant: 'destructive' as const,
    icon: XCircle,
    className: 'status-exception'
  },
  RETURNED: {
    label: 'Returned',
    variant: 'secondary' as const,
    icon: ArrowRight,
    className: 'status-delayed'
  }
};

export function StatusBadge({ status, className = '', showIcon = true }: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Badge
      variant={config.variant}
      className={`${config.className} ${className} inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border`}
    >
      {showIcon && <Icon className="h-3 w-3" />}
      {config.label}
    </Badge>
  );
}

export function getStatusProgress(status: CargoStatus): number {
  const progressMap = {
    CREATED: 10,
    PICKED_UP: 20,
    IN_TRANSIT: 60,
    OUT_FOR_DELIVERY: 90,
    DELIVERED: 100,
    DELAYED: 40,
    EXCEPTION: 30,
    CANCELLED: 0,
    RETURNED: 50
  };
  
  return progressMap[status] || 0;
}
