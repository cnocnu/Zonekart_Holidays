
import React, { useState, useEffect } from 'react';
import ReviewCard from './ReviewCard';
import { FormattedReview } from '@/services/reviewsService';

interface MobileCarouselProps {
  reviews: FormattedReview[];
}

const MobileCarousel: React.FC<MobileCarouselProps> = ({ reviews }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % (reviews.length || 1));
  };
  
  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? (reviews.length - 1 || 0) : prevIndex - 1
    );
  };
  
  useEffect(() => {
    const timer = setInterval(() => {
      if (reviews.length > 1) {
        nextTestimonial();
      }
    }, 8000);
    
    return () => clearInterval(timer);
  }, [reviews.length]);

  if (reviews.length === 0) {
    return null;
  }

  return (
    <div className="md:hidden">
      <ReviewCard review={reviews[currentIndex]} />
      
      {reviews.length > 1 && (
        <div className="flex justify-center mt-4">
          <button onClick={prevTestimonial} className="mx-1 p-2 rounded-full bg-white shadow hover:bg-gray-100">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button onClick={nextTestimonial} className="mx-1 p-2 rounded-full bg-white shadow hover:bg-gray-100">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default MobileCarousel;
