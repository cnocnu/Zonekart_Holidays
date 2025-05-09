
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
import { MapPin, Clock, Users, Calendar, ArrowRight } from 'lucide-react';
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
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Popular <span className="gradient-text">Travel Packages</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our most sought-after travel experiences. Discover amazing destinations and find your next adventure.
          </p>
        </div>
        
        {/* Destination Tabs */}
        <div className="mb-8 flex justify-center">
          <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="w-full max-w-3xl">
            <TabsList className="flex flex-wrap justify-center bg-white border rounded-full p-1 shadow-sm">
              {destinations.map((destination) => (
                <TabsTrigger 
                  key={destination} 
                  value={destination}
                  className="rounded-full px-4 py-2 text-sm data-[state=active]:bg-zonekart-blue data-[state=active]:text-white"
                >
                  {destination === 'all' ? 'All Destinations' : destination}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
        
        {isLoading ? (
          <div className="text-center py-8">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-zonekart-blue border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" role="status">
              <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Loading...</span>
            </div>
            <p className="mt-2 text-lg">Loading packages...</p>
          </div>
        ) : error ? (
          <div className="text-center py-8">
            <p className="text-lg text-red-500">Failed to load packages. Please try again.</p>
          </div>
        ) : filteredPackages.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-lg text-gray-500">No travel packages available at the moment.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {filteredPackages.map((pkg) => (
                <Card key={pkg.id} className="overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-0 flex flex-col h-full transform hover:-translate-y-1 hover:scale-[1.01]">
                  <div className="h-56 relative overflow-hidden group">
                    <img 
                      src={pkg.image_path} 
                      alt={pkg.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 z-10">
                      <Badge className="bg-zonekart-orange text-white font-bold px-3 py-1 rounded-full shadow-md">
                        {formatPrice(pkg.price)}
                      </Badge>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <CardContent className="p-5 flex-grow flex flex-col">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                    
                    <div className="space-y-2 mb-4 flex-grow">
                      <div className="flex items-center text-gray-600">
                        <MapPin className="h-4 w-4 mr-2 text-zonekart-blue" />
                        <span className="text-sm">{pkg.name}</span>
                      </div>
                      
                      <div className="flex items-center text-gray-600">
                        <Clock className="h-4 w-4 mr-2 text-zonekart-blue" />
                        <span className="text-sm">{getDuration(pkg)}</span>
                      </div>
                      
                      <div className="flex items-center text-gray-600">
                        <Calendar className="h-4 w-4 mr-2 text-zonekart-blue" />
                        <span className="text-sm">{getTravelWindow(pkg)}</span>
                      </div>
                      
                      <div className="flex items-center text-gray-600">
                        <Users className="h-4 w-4 mr-2 text-zonekart-blue" />
                        <span className="text-sm">Min {getMinTravellers(pkg)} travelers</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 mt-auto">
                      <Link to={`/country/${encodeURIComponent(pkg.name)}`}>
                        <Button variant="outline" className="w-full border-zonekart-blue text-zonekart-blue hover:bg-zonekart-blue/10 transition-all hover:shadow-md">
                          Details
                        </Button>
                      </Link>
                      <Link to="/contact">
                        <Button className="w-full bg-zonekart-orange hover:bg-zonekart-orange/90 text-white transition-all hover:shadow-md">
                          Book Now
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="text-center">
              <Link to="/countries">
                <Button className="bg-zonekart-blue hover:bg-zonekart-blue/90 px-8 py-3 rounded-full text-white font-medium text-lg transition-all transform hover:scale-105 shadow-md">
                  Explore More Packages <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default HomePackagePreview;
