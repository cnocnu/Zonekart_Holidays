import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getCountryPackages } from '@/services/countryPackageService';
import { getCustomerTravelImagesByCountry } from '@/services/customerTravelImagesService';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { ArrowLeft, Check, MapPin, Calendar, Clock, Users } from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";
import TravelerExperiencesSlideshow from '@/components/TravelerExperiencesSlideshow';
import { Card } from '@/components/ui/card';
import { AspectRatio } from "@/components/ui/aspect-ratio";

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
  
  // Default placeholder image if any package is missing an image
  const placeholderImage = "/placeholder.svg";

  if (error) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-12">
          <Button
            variant="outline"
            onClick={() => navigate('/countries')}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to all packages
          </Button>
          
          <div className="text-center py-12">
            <p className="text-lg text-red-500">
              Sorry, there was an error loading the details. Please try again later.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12">
          <Button
            variant="outline"
            onClick={() => navigate('/countries')}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to all packages
          </Button>
          
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-lg">Loading package details...</p>
            </div>
          ) : countryPackages.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-gray-500">No packages found for {decodedName}</p>
            </div>
          ) : (
            <div className="space-y-12">
              {/* Country Name Header */}
              <div className="flex items-center mb-6">
                <MapPin className="h-6 w-6 mr-2 text-zonekart-blue" />
                <h1 className="text-3xl font-bold">{decodedName}</h1>
              </div>
              
              {/* Country Packages List - Changed from grid to flex column */}
              <div className="mb-10">
                <h2 className="text-2xl font-semibold mb-6">Available Packages</h2>
                <div className="flex flex-col space-y-6">
                  {countryPackages.map((packageData, index) => (
                    <Card key={packageData.id} className="overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 border-0 w-full">
                      <div className="grid md:grid-cols-3 h-full">
                        <div className="md:col-span-1 h-full">
                          {/* New: Using AspectRatio for consistent image sizing */}
                          <AspectRatio ratio={4/3} className="h-full">
                            <img 
                              src={packageData.image_path || placeholderImage} 
                              alt={packageData.name} 
                              className="w-full h-full object-cover rounded-l-lg"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = placeholderImage;
                              }}
                            />
                          </AspectRatio>
                        </div>
                        <div className="p-4 md:col-span-2">
                          <div className="flex justify-between items-start">
                            <h3 className="text-xl font-bold mb-2">{packageData.name}</h3>
                            <p className="text-lg font-bold text-zonekart-blue">
                              {formatPrice(packageData.price)}
                            </p>
                          </div>
                          
                          <div className="space-y-2 mb-4 text-sm">
                            <div className="flex items-center text-gray-600">
                              <Clock className="h-4 w-4 mr-2 text-zonekart-blue" />
                              <span>{getDuration(index)}</span>
                            </div>
                            
                            <div className="flex items-center text-gray-600">
                              <Users className="h-4 w-4 mr-2 text-zonekart-blue" />
                              <span>Min {Math.floor(Math.random() * 3) + 2} travelers</span>
                            </div>
                          </div>
                          
                          <div className="mb-4 line-clamp-2">
                            <p className="text-gray-600 text-sm">{packageData.description.substring(0, 120)}...</p>
                          </div>
                          
                          <div className="flex flex-wrap gap-2 mb-3">
                            {packageData.inclusions.slice(0, 3).map((inclusion, i) => (
                              <span key={i} className="inline-flex items-center px-2 py-1 bg-gray-100 text-xs rounded">
                                <Check className="h-3 w-3 mr-1 text-zonekart-teal" />
                                {inclusion}
                              </span>
                            ))}
                            {packageData.inclusions.length > 3 && (
                              <span className="inline-flex items-center px-2 py-1 bg-gray-100 text-xs rounded">
                                +{packageData.inclusions.length - 3} more
                              </span>
                            )}
                          </div>
                          
                          <Button 
                            className="w-full mt-2 bg-zonekart-blue hover:bg-zonekart-blue/90"
                            onClick={() => navigate('/contact')}
                          >
                            Enquire Now
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
              
              {/* Traveler Experiences - Only render if there are images */}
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
