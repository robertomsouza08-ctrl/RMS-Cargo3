
'use client';

import React from 'react';
import { Search, Package } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface SearchBarProps {
  onSearch: (trackingCode: string) => void;
  loading?: boolean;
  className?: string;
}

export function SearchBar({ onSearch, loading = false, className = '' }: SearchBarProps) {
  const [trackingCode, setTrackingCode] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingCode.trim()) {
      onSearch(trackingCode.trim().toUpperCase());
    }
  };

  const sampleCodes = [
    'RMS001234567',
    'RMS002567891', 
    'RMS003891234',
    'RMS008654987'
  ];

  return (
    <div className={`w-full ${className}`}>
      <Card className="p-6 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-2">
              <Package className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold text-gray-900">Track Your Shipment</h2>
            </div>
            <p className="text-muted-foreground">Enter your tracking code to get real-time updates</p>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Enter tracking code (e.g., RMS001234567)"
              value={trackingCode}
              onChange={(e) => setTrackingCode(e.target.value)}
              className="pl-10 pr-4 h-12 text-base border-2 focus:border-primary"
              disabled={loading}
            />
          </div>

          <Button
            type="submit"
            className="w-full h-12 text-base font-semibold"
            disabled={!trackingCode.trim() || loading}
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Tracking...
              </>
            ) : (
              <>
                <Search className="mr-2 h-4 w-4" />
                Track Shipment
              </>
            )}
          </Button>
        </form>

        {/* Sample tracking codes */}
        <div className="mt-6 pt-4 border-t border-gray-100">
          <p className="text-sm text-muted-foreground mb-2">Try these sample tracking codes:</p>
          <div className="flex flex-wrap gap-2">
            {sampleCodes.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setTrackingCode(code)}
                className="px-3 py-1 text-xs font-mono bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                disabled={loading}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
