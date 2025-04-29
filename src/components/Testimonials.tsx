
import React from 'react';
import { Star } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { getGoogleReviews, formatGoogleReviews } from '@/services/reviewsService';
import DesktopCarousel from './reviews/DesktopCarousel';
import MobileCarousel from './reviews/MobileCarousel';
import ReviewHeader from './reviews/ReviewHeader';

const Testimonials = () => {
  // Fetch reviews from Supabase with better error handling
  const { data: reviews = [], isLoading, error } = useQuery({
    queryKey: ['googleReviews'],
    queryFn: getGoogleReviews,
    retry: 3,
    staleTime: 5 * 60 * 1000, // 5 minutes
    onError: (err) => console.error('Error in testimonials query:', err)
  });
  
  console.log('Fetched reviews:', reviews); // Debug log
  
  // Map Supabase reviews to the format expected by the component
  const formattedReviews = formatGoogleReviews(reviews);
  console.log('Formatted reviews:', formattedReviews); // Debug log
  
  if (isLoading) {
    return (
      <section id="testimonials" className="section-padding bg-zonekart-blue/5 py-16">
        <div className="container mx-auto text-center">
          <p>Loading reviews...</p>
        </div>
      </section>
    );
  }
  
  if (error || formattedReviews.length === 0) {
    return (
      <section id="testimonials" className="section-padding bg-zonekart-blue/5 py-16">
        <div className="container mx-auto text-center">
          <h2 className="section-title">
            <span className="gradient-text">5.0</span> Star Rating on Google
          </h2>
          <div className="flex justify-center items-center gap-2 my-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
            ))}
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-4">
            {error ? `Failed to load reviews: ${error instanceof Error ? error.message : 'Please try again later'}` : "No reviews available at the moment."}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="testimonials" className="section-padding bg-zonekart-blue/5 py-16">
      <div className="container mx-auto">
        <ReviewHeader reviewCount={formattedReviews.length} />
        
        {/* Desktop Carousel */}
        <DesktopCarousel reviews={formattedReviews} />
        
        {/* Mobile Carousel */}
        <MobileCarousel reviews={formattedReviews} />

        <div className="mt-10 text-center">
          <p className="text-lg font-semibold text-zonekart-blue">
            1ST FLOOR, NCS MULTIPLEX, RTC Complex Area, Balaji Nagar, Vizianagaram, Andhra Pradesh 535003, India
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
