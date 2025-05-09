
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
import { Users, Calendar } from 'lucide-react';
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
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold mb-4">
        Traveler Experiences
      </h2>
      
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {images.map((image) => (
            <CarouselItem key={image.id} className="md:basis-1/3 lg:basis-1/4 pl-4">
              <div className="h-full">
                <Card className="overflow-hidden border-0 shadow-lg h-full">
                  <CardContent className="p-0">
                    <div className="relative">
                      <AspectRatio ratio={1/1} className="bg-gray-100">
                        <img 
                          src={image.image_url} 
                          alt={`Travelers in ${image.country}`}
                          className="w-full h-full object-cover object-center rounded-t-lg"
                        />
                      </AspectRatio>
                      
                      {/* Instagram-style overlay gradient at bottom */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent h-20 rounded-b-lg"></div>
                      
                      {/* Info overlay at bottom */}
                      <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4" />
                          <span className="text-sm font-medium">
                            {image.number_of_people} {image.number_of_people === 1 ? 'traveler' : 'travelers'}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-3">
                      <div className="flex items-center space-x-1 text-gray-600">
                        <Calendar className="h-4 w-4" />
                        <span className="text-sm">{formatDate(image.travel_date)}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Shared {formatDistanceToNow(new Date(image.uploaded_at))} ago
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        <div className="flex items-center justify-center gap-2 mt-4">
          <CarouselPrevious className="static transform-none" />
          <CarouselNext className="static transform-none" />
        </div>
      </Carousel>
    </div>
  );
};

export default TravelerExperiencesSlideshow;
