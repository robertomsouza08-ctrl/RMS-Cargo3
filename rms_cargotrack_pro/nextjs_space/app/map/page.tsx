
import { Header } from '@/components/shared/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  MapPin,
  Navigation,
  Satellite,
  Globe,
  Truck,
  Package,
  AlertCircle
} from 'lucide-react';

export default function MapPage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto max-w-7xl px-4 py-8">
        <div className="space-y-8">
          {/* Page Header */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <MapPin className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold text-gray-900">Live Tracking Map</h1>
            </div>
            <p className="text-muted-foreground">
              Real-time visualization of all active shipments across the global logistics network.
            </p>
          </div>

          {/* Map Container */}
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Main Map */}
            <div className="lg:col-span-3">
              <Card className="h-[600px]">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Navigation className="h-5 w-5 text-primary" />
                      Global Shipment Map
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-xs">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-1 animate-pulse" />
                        Live
                      </Badge>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-full p-6">
                  {/* Interactive Map Placeholder */}
                  <div className="h-full w-full bg-gradient-to-br from-blue-100 via-blue-50 to-green-50 rounded-lg relative overflow-hidden">
                    {/* World Map SVG Background */}
                    <div className="absolute inset-0 opacity-20">
                      <svg className="w-full h-full" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
                        {/* Simple world map outline paths */}
                        <path d="M150 100 L200 80 L250 90 L300 110 L350 100 L400 120 L450 110 L500 130 L550 120 L600 140 L650 130 L700 150" 
                              stroke="#1e40af" strokeWidth="2" fill="none" opacity="0.3" />
                        <path d="M100 200 L150 180 L200 190 L250 200 L300 210 L350 200 L400 220 L450 210 L500 230 L550 220 L600 240 L650 230 L700 250" 
                              stroke="#1e40af" strokeWidth="2" fill="none" opacity="0.3" />
                        <path d="M120 300 L170 280 L220 290 L270 300 L320 310 L370 300 L420 320 L470 310 L520 330 L570 320 L620 340 L670 330" 
                              stroke="#1e40af" strokeWidth="2" fill="none" opacity="0.3" />
                      </svg>
                    </div>

                    {/* Animated Shipment Markers */}
                    <div className="absolute top-24 left-32 animate-pulse">
                      <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg">
                        <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-75"></div>
                      </div>
                    </div>
                    
                    <div className="absolute top-32 left-64 animate-pulse" style={{animationDelay: '0.5s'}}>
                      <div className="w-4 h-4 bg-orange-500 rounded-full border-2 border-white shadow-lg">
                        <div className="absolute inset-0 bg-orange-500 rounded-full animate-ping opacity-75"></div>
                      </div>
                    </div>
                    
                    <div className="absolute top-40 right-48 animate-pulse" style={{animationDelay: '1s'}}>
                      <div className="w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg">
                        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>
                      </div>
                    </div>

                    <div className="absolute bottom-32 left-48 animate-pulse" style={{animationDelay: '1.5s'}}>
                      <div className="w-4 h-4 bg-purple-500 rounded-full border-2 border-white shadow-lg">
                        <div className="absolute inset-0 bg-purple-500 rounded-full animate-ping opacity-75"></div>
                      </div>
                    </div>

                    {/* Map Controls */}
                    <div className="absolute top-4 right-4 space-y-2">
                      <button className="w-8 h-8 bg-white border rounded shadow hover:shadow-md flex items-center justify-center">
                        +
                      </button>
                      <button className="w-8 h-8 bg-white border rounded shadow hover:shadow-md flex items-center justify-center">
                        -
                      </button>
                    </div>

                    {/* Integration Notice */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="bg-white/90 backdrop-blur-sm rounded-lg border p-3">
                        <div className="flex items-center space-x-2">
                          <AlertCircle className="h-4 w-4 text-blue-600" />
                          <div className="text-sm">
                            <span className="font-medium text-blue-900">Interactive Map Integration</span>
                            <p className="text-blue-700 text-xs">
                              Full interactive map with Mapbox/Google Maps integration available in production deployment.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Active Shipments */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Truck className="h-5 w-5 text-primary" />
                    Active Shipments
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {[
                      { code: 'RMS001234567', status: 'In Transit', color: 'bg-blue-500' },
                      { code: 'RMS002567891', status: 'Out for Delivery', color: 'bg-orange-500' },
                      { code: 'RMS005456123', status: 'In Transit', color: 'bg-green-500' },
                      { code: 'RMS006789456', status: 'Exception', color: 'bg-purple-500' },
                    ].map((shipment, index) => (
                      <div key={shipment.code} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50">
                        <div className="flex items-center space-x-2">
                          <div className={`w-3 h-3 rounded-full ${shipment.color}`}></div>
                          <div>
                            <p className="text-sm font-mono">{shipment.code}</p>
                            <p className="text-xs text-muted-foreground">{shipment.status}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Map Legend */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <MapPin className="h-5 w-5 text-primary" />
                    Legend
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">In Transit</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                      <span className="text-sm">Out for Delivery</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Arrived</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <span className="text-sm">Delayed</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <span className="text-sm">Exception</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Map Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Globe className="h-5 w-5 text-primary" />
                    Live Statistics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-3">
                    <div className="text-center p-3 bg-primary/5 rounded-lg">
                      <div className="text-2xl font-bold text-primary">8</div>
                      <div className="text-xs text-muted-foreground">Active Routes</div>
                    </div>
                    <div className="text-center p-3 bg-accent/5 rounded-lg">
                      <div className="text-2xl font-bold text-accent">156</div>
                      <div className="text-xs text-muted-foreground">Total Locations</div>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">99.8%</div>
                      <div className="text-xs text-muted-foreground">GPS Accuracy</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export const metadata = {
  title: 'Live Tracking Map - RMS CargoTrack Pro',
  description: 'Real-time visualization of all active shipments on an interactive map.',
};
