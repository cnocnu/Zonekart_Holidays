
import React from 'react';
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext
} from '@/components/ui/carousel';
import ReviewCard from './ReviewCard';
import { FormattedReview } from '@/services/reviewsService';

interface DesktopCarouselProps {
  reviews: FormattedReview[];
}

const DesktopCarousel: React.FC<DesktopCarouselProps> = ({ reviews }) => {
  return (
    <div className="hidden md:block">
      <Carousel className="w-full">
        <CarouselContent>
          {reviews.map((review) => (
            <CarouselItem key={review.id} className="md:basis-1/3">
              <ReviewCard review={review} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="hidden md:flex justify-center mt-4">
          <CarouselPrevious className="static transform-none mx-2" />
          <CarouselNext className="static transform-none mx-2" />
        </div>
      </Carousel>
    </div>
  );
};

export default DesktopCarousel;
