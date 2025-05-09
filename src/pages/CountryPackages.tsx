
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCountryPackages } from '@/services/countryPackageService';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { MapPin, ArrowRight } from 'lucide-react';

const CountryPackages = () => {
  const { data: packages = [], isLoading, error } = useQuery({
    queryKey: ['countryPackages'],
    queryFn: getCountryPackages,
    staleTime: 5 * 60 * 1000, // 5 minutes
    meta: {
      onError: (err: Error) => {
        console.error('Error fetching country packages:', err);
        toast.error('Failed to load country packages');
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
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <section className="py-16 bg-gradient-to-b from-white to-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Explore Our <span className="gradient-text">Travel Packages</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover our handpicked selection of incredible travel experiences across Asia and beyond.
                Find your perfect getaway today.
              </p>
            </div>
            
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-lg">Loading packages...</p>
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-lg text-red-500">Failed to load packages. Please try again.</p>
              </div>
            ) : packages.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-lg text-gray-500">No travel packages available at the moment. Please check back later.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {packages.map((pkg) => (
                  <Card key={pkg.id} className="overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={pkg.image_path} 
                        alt={pkg.name} 
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                    </div>
                    <CardContent className="p-6 flex-grow flex flex-col">
                      <div className="flex items-center mb-2">
                        <MapPin className="h-4 w-4 mr-1 text-zonekart-blue" />
                        <h3 className="text-lg font-bold">{pkg.name}</h3>
                      </div>
                      <p className="text-gray-600 mb-3 line-clamp-2 flex-grow">
                        {pkg.description}
                      </p>
                      <div className="flex items-center justify-between mt-auto">
                        <p className="text-lg font-bold text-zonekart-orange">
                          {formatPrice(pkg.price)}
                        </p>
                        <span className="text-sm text-gray-500">
                          {pkg.inclusions.length} inclusions
                        </span>
                      </div>
                      <div className="mt-4 flex justify-end">
                        <Link to={`/country/${encodeURIComponent(pkg.name)}`}>
                          <Button className="bg-zonekart-blue hover:bg-zonekart-blue/90">
                            Details <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default CountryPackages;
