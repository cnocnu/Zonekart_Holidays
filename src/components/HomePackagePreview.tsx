
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { CountryPackage } from '@/services/countryPackageService';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

const HomePackagePreview = () => {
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

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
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
        
        {isLoading ? (
          <div className="text-center py-8">
            <p className="text-lg">Loading packages...</p>
          </div>
        ) : error ? (
          <div className="text-center py-8">
            <p className="text-lg text-red-500">Failed to load packages. Please try again.</p>
          </div>
        ) : packages.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-lg text-gray-500">No travel packages available at the moment.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {packages.map((pkg) => (
                <Card key={pkg.id} className="overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
                  <div className="h-40 overflow-hidden">
                    <img 
                      src={pkg.image_path} 
                      alt={pkg.name} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                  <CardContent className="p-4 flex-grow flex flex-col">
                    <div className="flex items-center mb-2">
                      <MapPin className="h-4 w-4 mr-1 text-zonekart-blue" />
                      <h3 className="text-lg font-bold">{pkg.name}</h3>
                    </div>
                    <p className="text-gray-600 mb-3 text-sm line-clamp-2 flex-grow">
                      {pkg.description}
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      <p className="text-lg font-bold text-zonekart-orange">
                        {formatPrice(pkg.price)}
                      </p>
                    </div>
                    <div className="mt-3">
                      <Link to={`/country/${encodeURIComponent(pkg.name)}`}>
                        <Button variant="outline" className="w-full border-zonekart-blue text-zonekart-blue hover:bg-zonekart-blue/10">
                          Details
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="text-center">
              <Link to="/countries">
                <Button className="bg-zonekart-blue hover:bg-zonekart-blue/90 px-6 py-3 rounded-md text-white font-medium text-lg transition-all transform hover:scale-105">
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
