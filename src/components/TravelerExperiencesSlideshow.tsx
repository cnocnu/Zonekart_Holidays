
import React from 'react';
import { CustomerTravelImage } from '@/services/customerTravelImagesService';
import { formatDistanceToNow } from 'date-fns';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Users, Calendar, Camera, Heart, Star } from 'lucide-react';
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Card, CardContent } from "@/components/ui/card";

interface TravelerExperiencesSlideshowProps {
  images: CustomerTravelImage[];
}

const TravelerExperiencesSlideshow = ({ images }: TravelerExperiencesSlideshowProps) => {
  if (images.length === 0) {
    return null;
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="mb-16">
      {/* Enhanced Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center bg-zonekart-teal/10 text-zonekart-teal px-4 py-2 rounded-full text-sm font-semibold mb-4">
          <Camera className="h-4 w-4 mr-2" />
          Real Traveler Stories
        </div>
        <h2 className="text-4xl font-display font-bold mb-4">
          Shared by Fellow <span className="bg-gradient-to-r from-zonekart-coral via-zonekart-sunset to-zonekart-orange bg-clip-text text-transparent">Adventurers</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          See real moments captured by travelers who've experienced these incredible destinations
        </p>
      </div>
      
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {images.map((image) => (
            <CarouselItem key={image.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
              <div className="h-full">
                <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 h-full transform hover:-translate-y-2 bg-white rounded-2xl">
                  <CardContent className="p-0 relative">
                    <div className="relative overflow-hidden">
                      <AspectRatio ratio={4/5} className="bg-gradient-to-br from-zonekart-light-gray to-gray-100">
                        <img 
                          src={image.image_url} 
                          alt={`Travelers in ${image.country}`}
                          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                        />
                      </AspectRatio>
                      
                      {/* Enhanced gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
                      
                      {/* Love button overlay */}
                      <button className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/30 hover:scale-110">
                        <Heart className="h-4 w-4 text-white" />
                      </button>
                      
                      {/* Enhanced info overlay at bottom */}
                      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className="bg-white/20 backdrop-blur-sm p-1 rounded-lg">
                                <Users className="h-4 w-4" />
                              </div>
                              <span className="text-sm font-medium">
                                {image.number_of_people} {image.number_of_people === 1 ? 'traveler' : 'travelers'}
                              </span>
                            </div>
                            
                            <div className="flex items-center space-x-1 bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full">
                              <Star className="h-3 w-3 text-yellow-400 fill-current" />
                              <span className="text-xs font-medium">4.9</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <div className="bg-white/20 backdrop-blur-sm p-1 rounded-lg">
                              <Calendar className="h-4 w-4" />
                            </div>
                            <span className="text-sm">{formatDate(image.travel_date)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Enhanced bottom info section */}
                    <div className="p-4 bg-white">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-gray-600">
                          <div className="w-8 h-8 bg-gradient-to-r from-zonekart-coral to-zonekart-sunset rounded-full flex items-center justify-center">
                            <Camera className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">Amazing Experience</p>
                            <p className="text-xs text-gray-500">
                              Shared {formatDistanceToNow(new Date(image.uploaded_at))} ago
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-1">
                          <div className="w-2 h-2 bg-zonekart-teal rounded-full"></div>
                          <div className="w-2 h-2 bg-zonekart-coral rounded-full"></div>
                          <div className="w-2 h-2 bg-zonekart-sunset rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        {/* Enhanced carousel controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <CarouselPrevious className="static transform-none bg-white border-2 border-zonekart-blue/20 text-zonekart-blue hover:bg-zonekart-blue hover:text-white hover:border-zonekart-blue transition-all duration-300 rounded-xl h-12 w-12" />
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-zonekart-coral rounded-full"></div>
            <div className="w-8 h-2 bg-zonekart-coral/30 rounded-full"></div>
            <div className="w-2 h-2 bg-zonekart-coral/30 rounded-full"></div>
          </div>
          <CarouselNext className="static transform-none bg-white border-2 border-zonekart-blue/20 text-zonekart-blue hover:bg-zonekart-blue hover:text-white hover:border-zonekart-blue transition-all duration-300 rounded-xl h-12 w-12" />
        </div>
      </Carousel>
    </div>
  );
};

export default TravelerExperiencesSlideshow;
