
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCountryPackages } from '@/services/countryPackageService';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { MapPin, Calendar, Clock, Users, ArrowRight, Star, Heart, Plane, Globe } from 'lucide-react';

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
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white via-zonekart-light-gray to-white">
      <Navbar />
      
      <main className="flex-grow">
        {/* Enhanced Hero Section */}
        <section className="py-20 bg-gradient-to-br from-zonekart-blue via-zonekart-teal to-zonekart-ocean-blue text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Globe className="h-4 w-4 mr-2" />
                Worldwide Destinations
              </div>
              
              <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
                Explore Our <span className="text-zonekart-coral">Travel Packages</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                Discover our handpicked selection of incredible travel experiences across the globe.
                From exotic destinations to cultural adventures, find your perfect getaway today.
              </p>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-zonekart-coral/20 rounded-full blur-2xl"></div>
        </section>
        
        <section className="py-16">
          <div className="container mx-auto px-4">
            {isLoading ? (
              <div className="flex justify-center items-center py-20">
                <div className="text-center">
                  <div className="inline-block h-16 w-16 animate-spin rounded-full border-4 border-solid border-zonekart-coral border-r-transparent align-[-0.125em]" role="status">
                    <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Loading...</span>
                  </div>
                  <p className="mt-4 text-xl text-gray-600">Discovering amazing destinations...</p>
                </div>
              </div>
            ) : error ? (
              <div className="text-center py-20">
                <div className="max-w-md mx-auto">
                  <div className="text-6xl mb-4">🌍</div>
                  <p className="text-2xl text-gray-800 font-semibold mb-4">Oops! Something went wrong</p>
                  <p className="text-gray-600 mb-6">We couldn't load the travel packages. Please try again.</p>
                  <Button 
                    onClick={() => window.location.reload()} 
                    className="bg-zonekart-coral hover:bg-zonekart-coral/90 text-white px-8 py-3 rounded-xl"
                  >
                    Try Again
                  </Button>
                </div>
              </div>
            ) : packages.length === 0 ? (
              <div className="text-center py-20">
                <div className="max-w-md mx-auto">
                  <div className="text-6xl mb-4">✈️</div>
                  <p className="text-2xl text-gray-800 font-semibold mb-4">No packages available</p>
                  <p className="text-gray-600">Check back soon for amazing travel deals!</p>
                </div>
              </div>
            ) : (
              <>
                {/* Stats Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                  <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
                    <div className="text-3xl font-bold text-zonekart-coral mb-2">{packages.length}+</div>
                    <div className="text-gray-600">Destinations</div>
                  </div>
                  <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
                    <div className="text-3xl font-bold text-zonekart-teal mb-2">50K+</div>
                    <div className="text-gray-600">Happy Travelers</div>
                  </div>
                  <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
                    <div className="text-3xl font-bold text-zonekart-sunset mb-2">4.8★</div>
                    <div className="text-gray-600">Average Rating</div>
                  </div>
                  <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
                    <div className="text-3xl font-bold text-zonekart-blue mb-2">24/7</div>
                    <div className="text-gray-600">Support</div>
                  </div>
                </div>

                {/* Enhanced Package Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {packages.map((pkg, index) => (
                    <Card key={pkg.id} className="group overflow-hidden rounded-2xl shadow-lg transition-all duration-500 hover:shadow-2xl border-0 h-full flex flex-col transform hover:-translate-y-2 hover:scale-[1.02] bg-white">
                      {/* Enhanced Image Section */}
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src={pkg.image_path} 
                          alt={pkg.name} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        
                        {/* Price Badge */}
                        <div className="absolute top-4 right-4 z-10">
                          <div className="bg-white/95 backdrop-blur-sm text-zonekart-dark-blue px-4 py-2 rounded-full shadow-lg font-bold text-lg border border-white/20">
                            {formatPrice(pkg.price)}
                          </div>
                        </div>
                        
                        {/* Wishlist Button */}
                        <button className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110 z-10">
                          <Heart className="h-4 w-4 text-zonekart-coral" />
                        </button>
                        
                        {/* Featured Badge */}
                        <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                          <Badge className="bg-zonekart-coral text-white border-0 shadow-lg">
                            <Star className="h-3 w-3 mr-1 fill-current" />
                            Featured
                          </Badge>
                        </div>
                      </div>
                      
                      {/* Enhanced Content */}
                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-zonekart-coral transition-colors duration-300">{pkg.name}</h3>
                        
                        <div className="space-y-3 mb-6 flex-grow">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center text-gray-600">
                              <Clock className="h-4 w-4 mr-3 text-zonekart-teal" />
                              <span className="font-medium">{getDuration(index)}</span>
                            </div>
                            <Badge className="bg-zonekart-sunset/20 text-zonekart-sunset border-0 text-xs">
                              Best Seller
                            </Badge>
                          </div>
                          
                          <div className="flex items-center text-gray-600">
                            <MapPin className="h-4 w-4 mr-3 text-zonekart-coral" />
                            <span className="font-medium">{pkg.name}</span>
                          </div>
                          
                          <div className="flex items-center text-gray-600">
                            <Users className="h-4 w-4 mr-3 text-zonekart-teal" />
                            <span>Min {Math.floor(Math.random() * 3) + 2} travelers</span>
                          </div>

                          <div className="flex items-start text-gray-600">
                            <Calendar className="h-4 w-4 mr-3 text-zonekart-teal mt-1" />
                            <span className="text-sm">Available throughout the year</span>
                          </div>
                          
                          {/* Rating */}
                          <div className="flex items-center pt-2">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                              ))}
                            </div>
                            <span className="ml-2 text-sm text-gray-600">4.8 (89 reviews)</span>
                          </div>
                        </div>
                        
                        <div className="mt-auto">
                          <p className="mb-4 text-sm text-gray-500">
                            <span className="font-semibold text-gray-700">Inclusions:</span> {pkg.inclusions.slice(0, 2).join(', ')}
                            {pkg.inclusions.length > 2 && '...'}
                          </p>
                          
                          <div className="space-y-3">
                            <Link to={`/country/${encodeURIComponent(pkg.name)}`}>
                              <Button className="w-full bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl">
                                <Plane className="mr-2 h-4 w-4" />
                                Explore Package
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default CountryPackages;
