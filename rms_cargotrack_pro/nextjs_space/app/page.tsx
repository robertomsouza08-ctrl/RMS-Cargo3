
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/shared/header';
import { SearchSection } from './_components/search-section';
import { FeaturedShipments } from './_components/featured-shipments';
import { 
  Truck, 
  MapPin, 
  Clock, 
  Shield, 
  Globe, 
  Zap,
  BarChart3,
  Users,
  CheckCircle
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function HomePage() {
  const features = [
    {
      icon: MapPin,
      title: 'Real-time Tracking',
      description: 'Track your shipments with precise GPS location updates every few minutes.',
      color: 'text-blue-600 bg-blue-50'
    },
    {
      icon: Globe,
      title: 'Global Coverage',
      description: 'Worldwide shipping network with coverage across 200+ countries.',
      color: 'text-green-600 bg-green-50'
    },
    {
      icon: Shield,
      title: 'Secure Delivery',
      description: 'Advanced security measures and insurance coverage for all shipments.',
      color: 'text-purple-600 bg-purple-50'
    },
    {
      icon: Zap,
      title: 'Instant Notifications',
      description: 'Get instant updates via SMS, email, or push notifications.',
      color: 'text-orange-600 bg-orange-50'
    }
  ];

  const stats = [
    { label: 'Active Shipments', value: '2,847', icon: Truck },
    { label: 'Countries Served', value: '200+', icon: Globe },
    { label: 'Delivery Accuracy', value: '99.8%', icon: CheckCircle },
    { label: 'Avg. Delivery Time', value: '3.2 days', icon: Clock }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800">
        <div className="absolute inset-0 bg-black/10"></div>
        
        {/* Background Image with Parallax Effect */}
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://cdn.abacus.ai/images/57ba1d62-a102-4ed2-a697-e3ce1a318116.png"
            alt="Logistics warehouse background"
            fill
            className="object-cover object-center"
            priority
          />
        </div>

        <div className="relative container mx-auto max-w-7xl px-4 py-20 lg:py-32">
          <div className="text-center text-white space-y-6">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Truck className="h-5 w-5 text-orange-400" />
              <span className="text-sm font-medium">RMS CargoTrack Pro v6.0</span>
              <Badge variant="secondary" className="bg-orange-500 text-white text-xs">
                Smart UX Edition
              </Badge>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Professional Cargo
              <br />
              <span className="text-orange-400">Tracking System</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Track your shipments in real-time with our advanced logistics platform. 
              Get instant updates, interactive maps, and comprehensive delivery insights.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <div className="flex items-center space-x-2 text-blue-100">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>Real-time GPS tracking</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-100">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>Global coverage</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-100">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>Public API access</span>
              </div>
            </div>
          </div>
        </div>

        {/* Animated elements */}
        <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-blue-50 to-transparent"></div>
      </section>

      {/* Search Section */}
      <section className="relative -mt-10 z-10">
        <SearchSection />
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={stat.label} className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose RMS CargoTrack Pro?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Advanced tracking technology meets intuitive design to deliver the most 
              comprehensive cargo monitoring experience available.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={feature.title} className="interactive-card border-0 shadow-lg">
                <CardContent className="p-6 text-center space-y-4">
                  <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center ${feature.color}`}>
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Shipments */}
      <section className="py-20 bg-white">
        <FeaturedShipments />
      </section>

      {/* API Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-4">
              <BarChart3 className="h-4 w-4 text-orange-400" />
              <span className="text-sm font-medium">Developer Friendly</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Public REST API
            </h2>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">
              Integrate our tracking capabilities into your applications with our comprehensive REST API.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-white mb-3">Tracking Endpoint</h3>
                <div className="bg-black/30 rounded-lg p-4 mb-4">
                  <code className="text-green-400 text-sm">
                    GET /api/tracking?code=RMS001234567
                  </code>
                </div>
                <p className="text-blue-100 text-sm">
                  Get complete tracking information including location history, events, and estimated delivery.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-white mb-3">Nearby Search</h3>
                <div className="bg-black/30 rounded-lg p-4 mb-4">
                  <code className="text-green-400 text-sm">
                    GET /api/nearby?lat=40.7&lng=-74.0
                  </code>
                </div>
                <p className="text-blue-100 text-sm">
                  Find all shipments within a specified radius of any geographic coordinates.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <div className="inline-flex gap-4">
              <Link 
                href="/api/tracking?code=RMS001234567" 
                target="_blank"
                className="inline-flex items-center px-6 py-3 bg-white text-blue-900 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                <BarChart3 className="mr-2 h-4 w-4" />
                Try API Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Truck className="h-8 w-8 text-primary" />
              <div>
                <h3 className="text-2xl font-bold text-gradient">RMS CargoTrack Pro</h3>
                <p className="text-sm text-gray-400">Professional Logistics Solutions</p>
              </div>
            </div>
            
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              Advanced cargo tracking system providing real-time visibility into your supply chain 
              with comprehensive analytics and global coverage.
            </p>

            <div className="border-t border-gray-800 pt-6">
              <p className="text-sm text-gray-500">
                © 2024 RMS CargoTrack Pro v6.0. Built with Next.js and modern web technologies.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
