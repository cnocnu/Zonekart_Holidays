
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { CountryPackage } from '@/services/countryPackageService';
import { updatePackageImage } from '@/services/packageImageService';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MapPin, Clock, Users, Calendar, ArrowRight, Star, Heart, Plane } from 'lucide-react';
import { toast } from 'sonner';

const HomePackagePreview = () => {
  const [activeTab, setActiveTab] = useState('all');
  
  const { data: packages = [], isLoading, error } = useQuery({
    queryKey: ['homeCountryPackages'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('countries')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(8);
        
      if (error) throw new Error(`Error fetching packages: ${error.message}`);
      return data as CountryPackage[];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    meta: {
      onError: (err: Error) => {
        console.error('Error fetching preview packages:', err);
        toast.error('Failed to load package previews');
      }
    }
  });

  // Extract unique destinations for tabs
  const destinations = ['all', ...new Set(packages.map(pkg => pkg.name))].slice(0, 7);

  const filteredPackages = activeTab === 'all' 
    ? packages 
    : packages.filter(pkg => pkg.name === activeTab);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  // Example data for additional fields - in a real app, these would be from the database
  const getDuration = (pkg: CountryPackage) => {
    const durations = ["3 Nights / 4 Days", "5 Nights / 6 Days", "7 Nights / 8 Days", "4 Nights / 5 Days"];
    return durations[Math.floor(Math.random() * durations.length)];
  };

  const getTravelWindow = (pkg: CountryPackage) => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const startMonth = months[Math.floor(Math.random() * 12)];
    const endMonth = months[Math.floor(Math.random() * 12)];
    return `${startMonth} - ${endMonth} 2024`;
  };

  const getMinTravellers = (pkg: CountryPackage) => {
    return Math.floor(Math.random() * 3) + 1;
  };
  
  return (
    <section className="py-20 bg-gradient-to-br from-white via-zonekart-light-gray to-white">
      <div className="container mx-auto px-4">
        {/* Enhanced Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-zonekart-coral/10 text-zonekart-coral px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Plane className="h-4 w-4 mr-2" />
            Handpicked Destinations
          </div>
          
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Popular <span className="bg-gradient-to-r from-zonekart-coral via-zonekart-sunset to-zonekart-orange bg-clip-text text-transparent">Travel Experiences</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover our most sought-after travel experiences. From exotic beaches to cultural adventures, 
            find your next unforgettable journey with our expertly curated packages.
          </p>
        </div>
        
        {/* Enhanced Destination Tabs */}
        <div className="mb-12 flex justify-center">
          <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="w-full max-w-4xl">
            <TabsList className="flex flex-wrap justify-center bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-2 shadow-lg">
              {destinations.map((destination) => (
                <TabsTrigger 
                  key={destination} 
                  value={destination}
                  className="rounded-xl px-6 py-3 text-sm font-medium data-[state=active]:bg-gradient-to-r data-[state=active]:from-zonekart-coral data-[state=active]:to-zonekart-sunset data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
                >
                  {destination === 'all' ? 'All Destinations' : destination}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
        
        {isLoading ? (
          <div className="text-center py-16">
            <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-zonekart-coral border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" role="status">
              <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Loading...</span>
            </div>
            <p className="mt-4 text-xl text-gray-600">Discovering amazing places...</p>
          </div>
        ) : error ? (
          <div className="text-center py-16">
            <p className="text-xl text-red-500">Failed to load packages. Please try again.</p>
          </div>
        ) : filteredPackages.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-gray-500">No travel packages available at the moment.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {filteredPackages.map((pkg) => (
                <Card key={pkg.id} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border-0 flex flex-col h-full transform hover:-translate-y-3 hover:scale-[1.02] bg-white">
                  {/* Enhanced Image Section */}
                  <div className="h-64 relative overflow-hidden">
                    <img 
                      src={pkg.image_path} 
                      alt={pkg.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    {/* Enhanced Overlay Effects */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Price Badge with Better Styling */}
                    <div className="absolute top-4 right-4 z-10">
                      <div className="bg-white/95 backdrop-blur-sm text-zonekart-dark-blue px-4 py-2 rounded-full shadow-lg font-bold text-lg border border-white/20">
                        {formatPrice(pkg.price)}
                      </div>
                    </div>
                    
                    {/* Wishlist Button */}
                    <button className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110 z-10">
                      <Heart className="h-4 w-4 text-zonekart-coral" />
                    </button>
                    
                    {/* Rating Badge */}
                    <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="flex items-center bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                        <Star className="h-3 w-3 mr-1 text-yellow-400 fill-current" />
                        4.8
                      </div>
                    </div>
                  </div>
                  
                  {/* Enhanced Content */}
                  <CardContent className="p-6 flex-grow flex flex-col">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-zonekart-coral transition-colors duration-300">{pkg.name}</h3>
                    
                    <div className="space-y-3 mb-6 flex-grow">
                      <div className="flex items-center text-gray-600">
                        <MapPin className="h-4 w-4 mr-3 text-zonekart-coral" />
                        <span className="font-medium">{pkg.name}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-gray-600">
                          <Clock className="h-4 w-4 mr-3 text-zonekart-teal" />
                          <span className="text-sm">{getDuration(pkg)}</span>
                        </div>
                        <Badge className="bg-zonekart-sunset/20 text-zonekart-sunset border-0 text-xs font-medium">
                          Hot Deal
                        </Badge>
                      </div>
                      
                      <div className="flex items-center text-gray-600">
                        <Calendar className="h-4 w-4 mr-3 text-zonekart-teal" />
                        <span className="text-sm">{getTravelWindow(pkg)}</span>
                      </div>
                      
                      <div className="flex items-center text-gray-600">
                        <Users className="h-4 w-4 mr-3 text-zonekart-teal" />
                        <span className="text-sm">Min {getMinTravellers(pkg)} travelers</span>
                      </div>
                    </div>
                    
                    {/* Enhanced Action Buttons */}
                    <div className="space-y-3 mt-auto">
                      <Link to="/contact">
                        <Button className="w-full bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl">
                          <span>Book Adventure</span>
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                      
                      <Link to={`/country/${encodeURIComponent(pkg.name)}`}>
                        <Button variant="outline" className="w-full border-2 border-zonekart-blue/30 text-zonekart-blue hover:bg-zonekart-blue hover:text-white font-medium py-3 rounded-xl transition-all duration-300">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {/* Enhanced CTA Section */}
            <div className="text-center">
              <div className="bg-gradient-to-r from-zonekart-blue/5 to-zonekart-teal/5 rounded-3xl p-8 mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready for Your Next Adventure?</h3>
                <p className="text-gray-600 mb-6">Explore our complete collection of travel packages and find your perfect getaway.</p>
                
                <Link to="/countries">
                  <Button className="bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral px-10 py-4 rounded-2xl text-white font-semibold text-lg transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl">
                    <Plane className="mr-3 h-5 w-5" />
                    Explore All Packages 
                    <ArrowRight className="ml-3 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default HomePackagePreview;
