
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getCountryPackages } from '@/services/countryPackageService';
import { getCustomerTravelImagesByCountry } from '@/services/customerTravelImagesService';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { ArrowLeft, Check, MapPin, Users, Calendar } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

const CountryDetail = () => {
  const { name } = useParams<{ name: string }>();
  const navigate = useNavigate();
  
  const decodedName = decodeURIComponent(name || '');
  
  // Fetch country package details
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
  
  const packageData = packages.find(pkg => pkg.name === decodedName);
  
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
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };
  
  const isLoading = isLoadingPackage || isLoadingImages;
  const error = packageError || imagesError;
  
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
          ) : !packageData ? (
            <div className="text-center py-12">
              <p className="text-lg text-gray-500">Package not found</p>
            </div>
          ) : (
            <div className="space-y-12">
              {/* Country Package Details */}
              <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                <div className="overflow-hidden rounded-xl shadow-lg">
                  <img 
                    src={packageData.image_path} 
                    alt={packageData.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-center">
                    <MapPin className="h-6 w-6 mr-2 text-zonekart-blue" />
                    <h1 className="text-3xl font-bold">{packageData.name}</h1>
                  </div>
                  
                  <div className="bg-zonekart-blue/10 px-5 py-4 rounded-lg">
                    <p className="text-2xl font-bold text-zonekart-dark-blue">
                      {formatPrice(packageData.price)}
                    </p>
                    <p className="text-gray-600">per person</p>
                  </div>
                  
                  <div>
                    <h2 className="text-xl font-semibold mb-3">Description</h2>
                    <p className="text-gray-700 whitespace-pre-line">
                      {packageData.description}
                    </p>
                  </div>
                  
                  <div>
                    <h2 className="text-xl font-semibold mb-3">Package Inclusions</h2>
                    <ScrollArea className="h-[200px] pr-4">
                      <ul className="space-y-2">
                        {packageData.inclusions.map((item, index) => (
                          <li key={index} className="flex items-start">
                            <Check className="h-5 w-5 mr-2 text-zonekart-teal flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </ScrollArea>
                  </div>
                </div>
              </div>
              
              {/* Customer Travel Images */}
              <div className="mt-16">
                <h2 className="text-2xl font-bold mb-6">
                  Traveler Experiences in {packageData.name}
                </h2>
                
                {customerImages.length === 0 ? (
                  <div className="text-center py-8 bg-gray-50 rounded-lg">
                    <p className="text-gray-500">
                      No traveler photos available yet. Be the first to visit and share your experience!
                    </p>
                  </div>
                ) : (
                  <Carousel className="w-full">
                    <CarouselContent>
                      {customerImages.map((image) => (
                        <CarouselItem key={image.id} className="md:basis-1/2 lg:basis-1/3">
                          <Card className="overflow-hidden border-0 shadow-md">
                            <div className="h-64 overflow-hidden">
                              <img 
                                src={image.image_url} 
                                alt={`Travelers in ${image.country}`}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <CardContent className="p-4">
                              <div className="flex items-center space-x-4 mb-2">
                                <div className="flex items-center text-gray-700">
                                  <Users className="h-4 w-4 mr-1" />
                                  <span>{image.number_of_people} {image.number_of_people === 1 ? 'traveler' : 'travelers'}</span>
                                </div>
                                <div className="flex items-center text-gray-700">
                                  <Calendar className="h-4 w-4 mr-1" />
                                  <span>{formatDate(image.travel_date)}</span>
                                </div>
                              </div>
                              <p className="text-xs text-gray-500">
                                Shared {formatDistanceToNow(new Date(image.uploaded_at))} ago
                              </p>
                            </CardContent>
                          </Card>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <div className="flex justify-center mt-4">
                      <CarouselPrevious className="static transform-none mx-2" />
                      <CarouselNext className="static transform-none mx-2" />
                    </div>
                  </Carousel>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CountryDetail;
