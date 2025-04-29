
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getGoogleReviews, formatGoogleReviews } from '@/services/reviewsService';
import DesktopCarousel from './reviews/DesktopCarousel';
import MobileCarousel from './reviews/MobileCarousel';
import ReviewHeader from './reviews/ReviewHeader';
import { useToast } from '@/hooks/use-toast';

const Testimonials = () => {
  const { toast } = useToast();
  
  // Fetch reviews from Supabase with better error handling
  const { data: rawReviews = [], isLoading, error } = useQuery({
    queryKey: ['googleReviews'],
    queryFn: getGoogleReviews,
    retry: 3,
    staleTime: 5 * 60 * 1000, // 5 minutes
    meta: {
      onError: (err: Error) => {
        console.error('Error in testimonials query:', err);
        toast({
          title: "Error loading reviews",
          description: "We're having trouble loading reviews from our database.",
          variant: "destructive"
        });
      }
    }
  });
  
  console.log('Raw reviews from query:', rawReviews); // Debug log
  
  // Map reviews to the format expected by the component
  const formattedReviews = React.useMemo(() => {
    return formatGoogleReviews(rawReviews || []);
  }, [rawReviews]);
  
  console.log('Formatted reviews in component:', formattedReviews); // Debug log
  
  if (isLoading) {
    return (
      <section id="testimonials" className="section-padding bg-zonekart-blue/5 py-16">
        <div className="container mx-auto text-center">
          <p>Loading reviews...</p>
        </div>
      </section>
    );
  }
  
  return (
    <section id="testimonials" className="section-padding bg-zonekart-blue/5 py-16">
      <div className="container mx-auto">
        <ReviewHeader reviewCount={formattedReviews.length} />
        
        {formattedReviews.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-lg text-gray-600">No reviews available in our database. Please add some reviews in Supabase.</p>
          </div>
        ) : (
          <>
            {/* Desktop Carousel */}
            <DesktopCarousel reviews={formattedReviews} />
            
            {/* Mobile Carousel */}
            <MobileCarousel reviews={formattedReviews} />
          </>
        )}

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
