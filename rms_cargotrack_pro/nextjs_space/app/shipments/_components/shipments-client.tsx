
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { SearchBar } from '@/components/shared/search-bar';
import { CargoCard } from '@/components/cargo/cargo-card';
import { StatusBadge, type CargoStatus } from '@/components/shared/status-badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { 
  Search, 
  Filter, 
  SortAsc, 
  Package,
  RefreshCw,
  Grid,
  List
} from 'lucide-react';

interface CargoData {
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
  trackingEvents: any[];
}

interface ShipmentsClientProps {
  initialCargos: CargoData[];
}

export function ShipmentsClient({ initialCargos }: ShipmentsClientProps) {
  const router = useRouter();
  const { toast } = useToast();
  
  const [cargos, setCargos] = React.useState(initialCargos);
  const [filteredCargos, setFilteredCargos] = React.useState(initialCargos);
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');
  
  // Filters
  const [statusFilter, setStatusFilter] = React.useState<string>('all');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [sortBy, setSortBy] = React.useState<string>('updated');

  // Filter and search logic
  React.useEffect(() => {
    let filtered = [...cargos];

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(cargo => cargo.status === statusFilter);
    }

    // Search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(cargo =>
        cargo.trackingCode.toLowerCase().includes(query) ||
        cargo.title.toLowerCase().includes(query) ||
        cargo.originCity.toLowerCase().includes(query) ||
        cargo.destinationCity.toLowerCase().includes(query) ||
        cargo.senderName.toLowerCase().includes(query) ||
        cargo.receiverName.toLowerCase().includes(query)
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'created':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'updated':
          return new Date(b.trackingEvents[0]?.timestamp || b.createdAt).getTime() - 
                 new Date(a.trackingEvents[0]?.timestamp || a.createdAt).getTime();
        case 'code':
          return a.trackingCode.localeCompare(b.trackingCode);
        case 'status':
          return a.status.localeCompare(b.status);
        default:
          return 0;
      }
    });

    setFilteredCargos(filtered);
  }, [cargos, statusFilter, searchQuery, sortBy]);

  const handleSearch = async (trackingCode: string) => {
    if (trackingCode.trim()) {
      router.push(`/track/${trackingCode.trim().toUpperCase()}`);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      window.location.reload();
    } catch (error) {
      console.error('Error refreshing:', error);
      toast({
        title: "Refresh Failed",
        description: "Unable to refresh shipments. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsRefreshing(false);
    }
  };

  const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'IN_TRANSIT', label: 'In Transit' },
    { value: 'OUT_FOR_DELIVERY', label: 'Out for Delivery' },
    { value: 'DELIVERED', label: 'Delivered' },
    { value: 'DELAYED', label: 'Delayed' },
    { value: 'EXCEPTION', label: 'Exception' },
    { value: 'PICKED_UP', label: 'Picked Up' },
  ];

  return (
    <div className="space-y-6">
      {/* Search Section */}
      <div className="max-w-2xl mx-auto">
        <SearchBar 
          onSearch={handleSearch}
          className="mb-6"
        />
      </div>

      {/* Filters and Controls */}
      <Card className="bg-white/80 backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            {/* Search Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search by code, title, location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            {/* Status Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Status</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Sort By */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Sort By</label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="updated">Last Updated</SelectItem>
                  <SelectItem value="created">Created Date</SelectItem>
                  <SelectItem value="code">Tracking Code</SelectItem>
                  <SelectItem value="status">Status</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* View Controls */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center border rounded-md">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={isRefreshing}
              >
                <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          </div>

          {/* Results Summary */}
          <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
            <span>
              Showing {filteredCargos.length} of {cargos.length} shipments
            </span>
            {statusFilter !== 'all' && (
              <div className="flex items-center space-x-2">
                <span>Filtered by:</span>
                <StatusBadge 
                  status={statusFilter as CargoStatus} 
                  className="text-xs"
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Shipments Grid/List */}
      {filteredCargos.length > 0 ? (
        <div className={
          viewMode === 'grid' 
            ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6' 
            : 'space-y-4'
        }>
          {filteredCargos.map((cargo, index) => (
            <div
              key={cargo.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <CargoCard 
                cargo={cargo} 
                showDetails={viewMode === 'grid'}
                className={viewMode === 'list' ? 'hover:shadow-md' : ''}
              />
            </div>
          ))}
        </div>
      ) : (
        <Card className="border-dashed">
          <CardContent className="p-12 text-center">
            <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No Shipments Found
            </h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery || statusFilter !== 'all'
                ? 'No shipments match your current filters. Try adjusting your search criteria.'
                : 'No shipments available at the moment.'}
            </p>
            {(searchQuery || statusFilter !== 'all') && (
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('all');
                }}
              >
                Clear Filters
              </Button>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
