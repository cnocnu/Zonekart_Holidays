

import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getGoogleReviews, formatGoogleReviews } from '@/services/reviewsService';
import TestimonialCard from './reviews/TestimonialCard';
import TestimonialsPagination from './reviews/TestimonialsPagination';
import { useToast } from '@/hooks/use-toast';

const Testimonials = () => {
  const { toast } = useToast();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  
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
  
  console.log('Raw reviews from database:', rawReviews);
  console.log('Total reviews fetched:', rawReviews?.length || 0);
  console.log('Query error:', error);
  console.log('Is loading:', isLoading);
  
  // Map reviews to the format expected by the component
  const formattedReviews = React.useMemo(() => {
    return formatGoogleReviews(rawReviews || []);
  }, [rawReviews]);
  
  console.log('Formatted reviews for display:', formattedReviews);
  
  // Calculate pagination
  const totalPages = Math.ceil(formattedReviews.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentReviews = formattedReviews.slice(startIndex, startIndex + itemsPerPage);
  
  // Calculate average rating
  const averageRating = formattedReviews.length > 0 
    ? (formattedReviews.reduce((sum, review) => sum + review.rating, 0) / formattedReviews.length).toFixed(1)
    : "5.0";
  
  if (isLoading) {
    return (
      <section id="testimonials" className="section-padding bg-gradient-to-br from-blue-50/50 to-teal-50/50 py-20">
        <div className="container mx-auto text-center">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-200 rounded-xl h-80 animate-pulse"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }
  
  return (
    <section id="testimonials" className="section-padding bg-gradient-to-br from-blue-50/50 to-teal-50/50 py-20">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-zonekart-blue via-zonekart-teal to-zonekart-ocean-blue bg-clip-text text-transparent">
              Customer Reviews & Testimonials
            </span>
          </h2>
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-7 h-7 text-yellow-400 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-3xl font-bold text-zonekart-blue">{averageRating}</span>
            <span className="text-gray-600 text-lg">• Based on {formattedReviews.length} Google Reviews</span>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Read authentic reviews from our valued customers who have experienced unforgettable journeys with Zonekart Holidays.
          </p>
        </div>
        
        {!rawReviews || rawReviews.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-white rounded-xl shadow-lg p-12 max-w-md mx-auto">
              <div className="w-16 h-16 bg-zonekart-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-zonekart-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No Reviews Found</h3>
              <p className="text-gray-600">The google_reviews table appears to be empty. Please add some review data to the database.</p>
            </div>
          </div>
        ) : (
          <>
            {/* Reviews Summary */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-4 bg-white/70 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-lg border border-white/20">
                <div className="text-sm text-gray-600">
                  <span className="font-semibold text-zonekart-blue">{formattedReviews.length}</span> Reviews
                </div>
                <div className="text-sm text-gray-400">•</div>
                <div className="text-sm text-gray-600">
                  <span className="font-semibold text-zonekart-blue">{averageRating}</span> Average Rating
                </div>
              </div>
            </div>

            {/* Pagination Controls - Top */}
            {totalPages > 1 && (
              <TestimonialsPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                className="mb-12"
              />
            )}
            
            {/* Reviews Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {currentReviews.map((review) => (
                <TestimonialCard key={review.id} review={review} />
              ))}
            </div>
            
            {/* Pagination Controls - Bottom */}
            {totalPages > 1 && (
              <TestimonialsPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                className="mt-8"
              />
            )}
          </>
        )}

        {/* About Zonekart Holidays - moved below testimonials */}
        <div className="mb-16 text-center">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20 max-w-6xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-zonekart-blue/10 rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-zonekart-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-zonekart-dark-gray">About Zonekart Holidays</h3>
            </div>
            <p className="text-lg text-zonekart-blue font-medium leading-relaxed mb-6">
              Your trusted travel partner for unforgettable holiday experiences in Asia and beyond
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Based in Vizianagaram, Andhra Pradesh, we specialize in crafting custom holiday packages to destinations across Asia, including Bali, Singapore, Thailand, Vietnam, and Armenia, as well as domestic destinations like Araku Valley. Our team of experienced travel experts ensures that every journey is meticulously planned for a seamless and memorable vacation experience.
            </p>
            
            {/* Statistics with Images */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                  <img 
                    src="https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&w=400&q=80" 
                    alt="Happy Travelers" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-3xl font-bold text-zonekart-blue mb-2">500+</div>
                <div className="text-gray-600 font-medium">Happy Travelers</div>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                  <img 
                    src="https://images.unsplash.com/photo-1721322800607-8c38375eef04?auto=format&fit=crop&w=400&q=80" 
                    alt="Tour Packages" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-3xl font-bold text-zonekart-blue mb-2">50+</div>
                <div className="text-gray-600 font-medium">Tour Packages</div>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                  <img 
                    src="https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=400&q=80" 
                    alt="Destinations" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-3xl font-bold text-zonekart-blue mb-2">15+</div>
                <div className="text-gray-600 font-medium">Destinations</div>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden shadow-lg bg-gradient-to-br from-zonekart-blue to-zonekart-teal flex items-center justify-center">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="text-3xl font-bold text-zonekart-blue mb-2">5+</div>
                <div className="text-gray-600 font-medium">Years Experience</div>
              </div>
            </div>
          </div>
        </div>

        {/* Company Address - moved to bottom */}
        <div className="mt-16 text-center">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20 max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-zonekart-coral/10 rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-zonekart-coral" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-zonekart-dark-gray">Visit Our Office</h3>
            </div>
            <p className="text-lg text-zonekart-blue font-medium leading-relaxed">
              1ST FLOOR, NCS MULTIPLEX, RTC Complex Area, Balaji Nagar<br />
              Vizianagaram, Andhra Pradesh 535003, India
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

