
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCountryPackages } from '@/services/countryPackageService';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { MapPin, Calendar, Clock, Users, ArrowRight } from 'lucide-react';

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

  // Example data for additional fields - in a real app, these would come from the database
  const getDuration = (index: number) => {
    const durations = ["3 Nights / 4 Days", "5 Nights / 6 Days", "7 Nights / 8 Days", "4 Nights / 5 Days"];
    return durations[index % durations.length];
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Explore Our <span className="gradient-text">Travel Packages</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover our handpicked selection of incredible travel experiences across the globe.
                Find your perfect getaway today.
              </p>
            </div>
            
            {isLoading ? (
              <div className="flex justify-center items-center py-16">
                <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-zonekart-blue border-r-transparent align-[-0.125em]" role="status">
                  <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Loading...</span>
                </div>
              </div>
            ) : error ? (
              <div className="text-center py-16">
                <p className="text-xl text-red-500">Failed to load packages. Please try again later.</p>
                <Button onClick={() => window.location.reload()} className="mt-4 bg-zonekart-blue hover:bg-zonekart-blue/90">
                  Retry
                </Button>
              </div>
            ) : packages.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-xl text-gray-500">No travel packages available at the moment.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
                {packages.map((pkg, index) => (
                  <Card key={pkg.id} className="overflow-hidden rounded-lg shadow-lg transition-shadow duration-300 hover:shadow-xl border-0 h-full flex flex-col">
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={pkg.image_path} 
                        alt={pkg.name} 
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                      <span className="absolute top-4 right-4 bg-zonekart-orange/90 text-white py-1 px-3 rounded-full text-sm font-bold">
                        {formatPrice(pkg.price)}
                      </span>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold mb-3 text-gray-800">{pkg.name}</h3>
                      
                      <div className="space-y-3 mb-4 flex-grow">
                        <div className="flex items-center text-gray-600">
                          <Clock className="h-4 w-4 mr-2 text-zonekart-blue" />
                          <span>{getDuration(index)}</span>
                        </div>
                        
                        <div className="flex items-center text-gray-600">
                          <MapPin className="h-4 w-4 mr-2 text-zonekart-blue" />
                          <span>{pkg.name}</span>
                        </div>
                        
                        <div className="flex items-center text-gray-600">
                          <Users className="h-4 w-4 mr-2 text-zonekart-blue" />
                          <span>Min {Math.floor(Math.random() * 3) + 2} travelers</span>
                        </div>

                        <div className="flex items-start">
                          <Calendar className="h-4 w-4 mr-2 text-zonekart-blue mt-1" />
                          <span className="text-gray-600 text-sm">Available throughout the year</span>
                        </div>
                      </div>
                      
                      <div className="mt-auto">
                        <p className="mb-3 text-sm text-gray-500">
                          <span className="font-medium">Inclusions:</span> {pkg.inclusions.slice(0, 2).join(', ')}
                          {pkg.inclusions.length > 2 && '...'}
                        </p>
                        
                        <Link to={`/country/${encodeURIComponent(pkg.name)}`}>
                          <Button className="w-full bg-zonekart-blue hover:bg-zonekart-blue/90 text-white flex items-center justify-center">
                            View Details <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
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
