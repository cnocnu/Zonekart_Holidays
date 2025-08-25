
import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getCountryPackages } from '@/services/countryPackageService';
import { getCustomerTravelImagesByCountry } from '@/services/customerTravelImagesService';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { ArrowLeft, Check, MapPin, Calendar, Clock, Users, Star, Heart, Plane, Camera } from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";
import TravelerExperiencesSlideshow from '@/components/TravelerExperiencesSlideshow';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const CountryDetail = () => {
  const { name } = useParams<{ name: string }>();
  const navigate = useNavigate();
  
  const decodedName = decodeURIComponent(name || '');
  
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  // Fetch all country packages
  const { 
    data: packages = [], 
    isLoading: isLoadingPackage,
    error: packageError
  } = useQuery({
    queryKey: ['countryPackages'],
    queryFn: getCountryPackages,
    staleTime: 5 * 60 * 1000,
    meta: {
      onError: (err: Error) => {
        console.error('Error fetching country packages:', err);
        toast.error('Failed to load package details');
      }
    }
  });
  
  // Filter packages for the selected country
  const countryPackages = packages.filter(pkg => pkg.name === decodedName);
  
  // Fetch customer travel images for this country
  const { 
    data: customerImages = [], 
    isLoading: isLoadingImages,
    error: imagesError
  } = useQuery({
    queryKey: ['customerTravelImages', decodedName],
    queryFn: () => getCustomerTravelImagesByCountry(decodedName),
    enabled: !!decodedName,
    meta: {
      onError: (err: Error) => {
        console.error('Error fetching customer travel images:', err);
        toast.error('Failed to load customer travel images');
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
  
  const getDuration = (index: number) => {
    const durations = ["3 Nights / 4 Days", "5 Nights / 6 Days", "7 Nights / 8 Days", "4 Nights / 5 Days"];
    return durations[index % durations.length];
  };
  
  const isLoading = isLoadingPackage || isLoadingImages;
  const error = packageError || imagesError;
  
  const placeholderImage = "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop";

  if (error) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-zonekart-light-gray to-white">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-12">
          <Button
            variant="outline"
            onClick={() => navigate('/countries')}
            className="mb-8 border-2 border-zonekart-blue/20 text-zonekart-blue hover:bg-zonekart-blue hover:text-white transition-all duration-300 rounded-xl"
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to all destinations
          </Button>
          
          <div className="text-center py-20">
            <div className="bg-red-50 rounded-3xl p-12 max-w-md mx-auto">
              <div className="text-red-500 text-6xl mb-4">⚠️</div>
              <p className="text-xl text-red-600 font-medium">
                Sorry, there was an error loading the details. Please try again later.
              </p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white via-zonekart-light-gray/30 to-white">
      <Navbar />
      
      <main className="flex-grow">
        {/* Enhanced Hero Section for Country */}
        <div className="relative h-[400px] bg-gradient-to-r from-zonekart-blue to-zonekart-teal overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-black/20"></div>
          
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white rounded-full"></div>
            <div className="absolute top-32 right-20 w-16 h-16 border-2 border-white rounded-full"></div>
            <div className="absolute bottom-20 left-1/4 w-12 h-12 border-2 border-white rounded-full"></div>
          </div>
          
          <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
            <Button
              variant="ghost"
              onClick={() => navigate('/countries')}
              className="self-start mb-8 text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300 rounded-xl"
            >
              <ArrowLeft className="h-4 w-4 mr-2" /> Back to all destinations
            </Button>
            
            <div className="max-w-4xl">
              <div className="flex items-center mb-6">
                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-2xl mr-4">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-2">{decodedName}</h1>
                  <p className="text-xl text-white/90">Discover amazing travel experiences</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 text-white/90">
                <div className="flex items-center">
                  <Plane className="h-5 w-5 mr-2" />
                  <span>{countryPackages.length} packages available</span>
                </div>
                {customerImages.length > 0 && (
                  <div className="flex items-center">
                    <Camera className="h-5 w-5 mr-2" />
                    <span>{customerImages.length} traveler photos</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16">
          {isLoading ? (
            <div className="text-center py-20">
              <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-zonekart-coral border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" role="status">
                <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Loading...</span>
              </div>
              <p className="mt-4 text-xl text-gray-600">Discovering amazing experiences...</p>
            </div>
          ) : countryPackages.length === 0 ? (
            <div className="text-center py-20">
              <div className="bg-zonekart-light-gray rounded-3xl p-12 max-w-md mx-auto">
                <div className="text-6xl mb-4">🏝️</div>
                <p className="text-xl text-gray-600">No packages found for {decodedName}</p>
                <p className="text-gray-500 mt-2">Check back soon for new holiday packages!</p>
              </div>
            </div>
          ) : (
            <div className="space-y-16">
              {/* Enhanced Packages Section */}
              <div>
                <div className="text-center mb-12">
                  <div className="inline-flex items-center bg-zonekart-coral/10 text-zonekart-coral px-4 py-2 rounded-full text-sm font-semibold mb-4">
                    <Star className="h-4 w-4 mr-2" />
                    Curated Experiences
                  </div>
                  <h2 className="text-4xl font-display font-bold mb-4">Available Travel Packages</h2>
                  <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Handpicked holiday experiences designed to give you the best of {decodedName}
                  </p>
                </div>
                
                <div className="grid gap-8">
                  {countryPackages.map((packageData, index) => (
                    <Card key={packageData.id} className="group overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border-0 bg-white transform hover:-translate-y-2">
                      <div className="grid lg:grid-cols-5 h-full">
                        {/* Enhanced Image Section */}
                        <div className="lg:col-span-2 relative h-64 lg:h-auto overflow-hidden">
                          <img 
                            src={packageData.image_path || placeholderImage} 
                            alt={packageData.name} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = placeholderImage;
                            }}
                          />
                          
                          {/* Gradient Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          
                          {/* Price Badge */}
                          <div className="absolute top-6 left-6">
                            <div className="bg-white/95 backdrop-blur-sm text-zonekart-dark-blue px-4 py-2 rounded-full shadow-lg font-bold text-lg">
                              {formatPrice(packageData.price)}
                            </div>
                          </div>
                          
                          {/* Wishlist Button */}
                          <button className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110">
                            <Heart className="h-4 w-4 text-zonekart-coral" />
                          </button>
                          
                          {/* Rating Badge */}
                          <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-all duration-300">
                            <div className="flex items-center bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                              <Star className="h-3 w-3 mr-1 text-yellow-400 fill-current" />
                              4.8
                            </div>
                          </div>
                        </div>
                        
                        {/* Enhanced Content Section */}
                        <div className="lg:col-span-3 p-8 flex flex-col">
                          <div className="flex justify-between items-start mb-6">
                            <div className="flex-grow">
                              <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-zonekart-coral transition-colors duration-300">
                                {packageData.name}
                              </h3>
                              
                              <div className="flex items-center text-gray-600 mb-4">
                                <MapPin className="h-5 w-5 mr-3 text-zonekart-coral" />
                                <span className="font-medium text-lg">{packageData.name}</span>
                              </div>
                            </div>
                            
                            <Badge className="bg-zonekart-sunset/20 text-zonekart-sunset border-0 text-sm font-medium ml-4">
                              Popular Choice
                            </Badge>
                          </div>
                          
                          {/* Package Details Grid */}
                          <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="flex items-center text-gray-600">
                              <div className="bg-zonekart-teal/10 p-2 rounded-xl mr-3">
                                <Clock className="h-4 w-4 text-zonekart-teal" />
                              </div>
                              <span className="text-sm font-medium">{getDuration(index)}</span>
                            </div>
                            
                            <div className="flex items-center text-gray-600">
                              <div className="bg-zonekart-teal/10 p-2 rounded-xl mr-3">
                                <Users className="h-4 w-4 text-zonekart-teal" />
                              </div>
                              <span className="text-sm font-medium">Min {Math.floor(Math.random() * 3) + 2} travelers</span>
                            </div>
                          </div>
                          
                          {/* Description */}
                          <div className="mb-6 flex-grow">
                            <p className="text-gray-600 leading-relaxed">{packageData.description.substring(0, 180)}...</p>
                          </div>
                          
                          {/* Inclusions */}
                          <div className="mb-6">
                            <h4 className="text-sm font-semibold text-gray-900 mb-3">What's Included:</h4>
                            <div className="flex flex-wrap gap-2">
                              {packageData.inclusions.slice(0, 4).map((inclusion, i) => (
                                <span key={i} className="inline-flex items-center px-3 py-1 bg-zonekart-light-blue/20 text-zonekart-blue text-xs rounded-full">
                                  <Check className="h-3 w-3 mr-1" />
                                  {inclusion}
                                </span>
                              ))}
                              {packageData.inclusions.length > 4 && (
                                <span className="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                                  +{packageData.inclusions.length - 4} more
                                </span>
                              )}
                            </div>
                          </div>
                          
                          {/* Action Button */}
                          <Button 
                            className="w-full bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral text-white font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
                            onClick={() => navigate('/contact')}
                          >
                            <Plane className="mr-2 h-5 w-5" />
                            Start Your Adventure
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
              
              {/* Enhanced Traveler Experiences */}
              {customerImages.length > 0 && (
                <TravelerExperiencesSlideshow images={customerImages} />
              )}
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CountryDetail;
