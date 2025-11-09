
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Header } from '@/components/shared/header';
import { Package, Search, ArrowLeft, AlertTriangle } from 'lucide-react';

export default function TrackingNotFound() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto max-w-4xl px-4 py-16">
        <div className="text-center">
          <Card className="max-w-md mx-auto">
            <CardContent className="p-8 space-y-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-red-50 flex items-center justify-center">
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
              
              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-gray-900">
                  Shipment Not Found
                </h1>
                <p className="text-muted-foreground">
                  We couldn't find a shipment with that tracking code. 
                  Please check the code and try again.
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Make sure your tracking code follows the format: <br />
                  <code className="bg-gray-100 px-2 py-1 rounded text-xs">RMS001234567</code>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild variant="default" className="flex-1">
                  <Link href="/">
                    <Search className="mr-2 h-4 w-4" />
                    Search Again
                  </Link>
                </Button>
                <Button asChild variant="outline" className="flex-1">
                  <Link href="/shipments">
                    <Package className="mr-2 h-4 w-4" />
                    View All Shipments
                  </Link>
                </Button>
              </div>

              <div className="pt-4 border-t">
                <div className="text-sm text-muted-foreground space-y-2">
                  <p className="font-medium">Try these sample tracking codes:</p>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {['RMS001234567', 'RMS002567891', 'RMS003891234'].map(code => (
                      <Button key={code} variant="ghost" size="sm" asChild>
                        <Link href={`/track/${code}`} className="font-mono text-xs">
                          {code}
                        </Link>
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
