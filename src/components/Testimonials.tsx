
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext
} from '@/components/ui/carousel';
import { Star, User, MessageSquare, Image as ImageIcon } from 'lucide-react';
import { getGoogleReviews, GoogleReview } from '@/services/reviewsService';
import { useQuery } from '@tanstack/react-query';

// Helper function to convert review count and photo count strings to numbers
const parseCount = (count: string | null): number => {
  if (!count) return 0;
  const num = parseInt(count);
  return isNaN(num) ? 0 : num;
};

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Fetch reviews from Supabase
  const { data: reviews = [], isLoading, error } = useQuery({
    queryKey: ['googleReviews'],
    queryFn: getGoogleReviews
  });
  
  // Map Supabase reviews to the format expected by the component
  const formattedReviews = reviews.map((review, index) => ({
    id: index + 1,
    name: review["Reviewer Name"] || "Anonymous",
    image: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 100)}.jpg`,
    destination: "",
    date: review["Time Posted"] || "",
    comment: review["Review Summary"] || "",
    rating: 5, // Default to 5-star rating
    reviewCount: parseCount(review["Review Count"]),
    photoCount: parseCount(review["Photo Count"])
  }));
  
  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % (formattedReviews.length || 1));
  };
  
  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? (formattedReviews.length - 1 || 0) : prevIndex - 1
    );
  };
  
  useEffect(() => {
    const timer = setInterval(() => {
      if (formattedReviews.length > 1) {
        nextTestimonial();
      }
    }, 8000);
    
    return () => clearInterval(timer);
  }, [formattedReviews.length]);
  
  // Calculate visible testimonials for carousel (current + next two)
  const visibleTestimonials = [];
  if (formattedReviews.length > 0) {
    for (let i = 0; i < Math.min(3, formattedReviews.length); i++) {
      const index = (currentIndex + i) % formattedReviews.length;
      visibleTestimonials.push(formattedReviews[index]);
    }
  }
  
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
            {error ? "Failed to load reviews. Please try again later." : "No reviews available at the moment."}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="testimonials" className="section-padding bg-zonekart-blue/5 py-16">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">
            <span className="gradient-text">5.0</span> Star Rating on Google
          </h2>
          <div className="flex justify-center items-center gap-2 my-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
            ))}
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Based on {formattedReviews.length} reviews from our happy travelers
          </p>
          
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            <div className="px-4 py-2 text-sm rounded-full bg-blue-100 text-blue-800 border">
              All
            </div>
            <div className="px-4 py-2 text-sm rounded-full border">
              Planning (9)
            </div>
            <div className="px-4 py-2 text-sm rounded-full border">
              Itinerary (6)
            </div>
            <div className="px-4 py-2 text-sm rounded-full border">
              Accommodation (5)
            </div>
            <div className="px-4 py-2 text-sm rounded-full border">
              Transportation (4)
            </div>
          </div>
        </div>
        
        {/* Desktop Carousel */}
        <div className="hidden md:block">
          <Carousel className="w-full">
            <CarouselContent>
              {formattedReviews.map((testimonial) => (
                <CarouselItem key={testimonial.id} className="md:basis-1/3">
                  <Card className="testimonial-card h-full overflow-hidden">
                    <div className="p-6">
                      <div className="flex items-start mb-4">
                        <div className="mr-4">
                          <Avatar className="w-14 h-14">
                            <AvatarImage src={testimonial.image} alt={testimonial.name} />
                            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-lg">{testimonial.name}</h4>
                            {testimonial.isNew && (
                              <div className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full">NEW</div>
                            )}
                          </div>
                          
                          {testimonial.reviewCount > 0 && (
                            <div className="flex items-center text-sm text-gray-600 gap-1">
                              <MessageSquare className="w-4 h-4" />
                              <span>{testimonial.reviewCount} reviews</span>
                              {testimonial.photoCount > 0 && (
                                <>
                                  <span>•</span>
                                  <ImageIcon className="w-4 h-4" />
                                  <span>{testimonial.photoCount} photos</span>
                                </>
                              )}
                            </div>
                          )}
                          
                          {(testimonial.destination || testimonial.date) && (
                            <div className="flex items-center text-sm text-gray-600">
                              {testimonial.destination && <span className="mr-2">{testimonial.destination}</span>}
                              {testimonial.destination && testimonial.date && <span>•</span>}
                              {testimonial.date && <span className="ml-2">{testimonial.date}</span>}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="mb-3">
                        <div className="flex mb-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-5 h-5 ${i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                            />
                          ))}
                        </div>
                      </div>
                      
                      <p className="text-gray-700 italic">
                        "{testimonial.comment}"
                      </p>
                    </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:flex justify-center mt-4">
              <CarouselPrevious className="static transform-none mx-2" />
              <CarouselNext className="static transform-none mx-2" />
            </div>
          </Carousel>
        </div>
          
        {/* Mobile Carousel (Single Item) */}
        <div className="md:hidden">
          {formattedReviews.length > 0 && (
            <Card className="testimonial-card overflow-hidden">
              <div className="p-6">
                <div className="flex items-start mb-4">
                  <div className="mr-4">
                    <Avatar className="w-14 h-14">
                      <AvatarImage 
                        src={formattedReviews[currentIndex].image} 
                        alt={formattedReviews[currentIndex].name}
                      />
                      <AvatarFallback>{formattedReviews[currentIndex].name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-lg">{formattedReviews[currentIndex].name}</h4>
                      {formattedReviews[currentIndex].isNew && (
                        <div className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full">NEW</div>
                      )}
                    </div>
                    
                    {formattedReviews[currentIndex].reviewCount > 0 && (
                      <div className="flex items-center text-sm text-gray-600 gap-1">
                        <MessageSquare className="w-4 h-4" />
                        <span>{formattedReviews[currentIndex].reviewCount} reviews</span>
                        {formattedReviews[currentIndex].photoCount > 0 && (
                          <>
                            <span>•</span>
                            <ImageIcon className="w-4 h-4" />
                            <span>{formattedReviews[currentIndex].photoCount} photos</span>
                          </>
                        )}
                      </div>
                    )}
                    
                    {(formattedReviews[currentIndex].destination || formattedReviews[currentIndex].date) && (
                      <div className="flex items-center text-sm text-gray-600">
                        {formattedReviews[currentIndex].destination && (
                          <span className="mr-2">{formattedReviews[currentIndex].destination}</span>
                        )}
                        {formattedReviews[currentIndex].destination && formattedReviews[currentIndex].date && <span>•</span>}
                        {formattedReviews[currentIndex].date && (
                          <span className="ml-2">{formattedReviews[currentIndex].date}</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="mb-3">
                  <div className="flex mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${i < formattedReviews[currentIndex].rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                </div>
                
                <p className="text-gray-700 italic">
                  "{formattedReviews[currentIndex].comment}"
                </p>
              </div>
            </Card>
          )}
          
          {formattedReviews.length > 1 && (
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
