
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { SearchBar } from '@/components/shared/search-bar';
import { useToast } from '@/hooks/use-toast';

export function SearchSection() {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = React.useState(false);

  const handleSearch = async (trackingCode: string) => {
    setLoading(true);
    
    try {
      // Validate tracking code format (basic validation)
      if (!/^RMS\d{9}$/.test(trackingCode)) {
        toast({
          title: "Invalid Tracking Code",
          description: "Please enter a valid RMS tracking code (e.g., RMS001234567)",
          variant: "destructive",
        });
        return;
      }

      // Check if cargo exists via API
      const response = await fetch(`/api/tracking?code=${trackingCode}`);
      
      if (response.ok) {
        const data = await response.json();
        
        // Navigate to tracking page
        router.push(`/track/${trackingCode}`);
        
        toast({
          title: "Shipment Found",
          description: `Tracking ${data.data.title}`,
        });
      } else if (response.status === 404) {
        toast({
          title: "Shipment Not Found",
          description: `No shipment found with tracking code: ${trackingCode}`,
          variant: "destructive",
        });
      } else {
        throw new Error('Failed to fetch tracking data');
      }
    } catch (error) {
      console.error('Search error:', error);
      toast({
        title: "Search Error",
        description: "Unable to search for shipment. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-7xl px-4">
      <div className="max-w-2xl mx-auto">
        <SearchBar 
          onSearch={handleSearch} 
          loading={loading}
          className="animate-slide-up"
        />
      </div>
    </div>
  );
}
