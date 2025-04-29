
import React, { useState, useEffect } from 'react';
import { testimonialsData } from '@/data/testimonialsData';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext
} from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';
import { Star, User, MessageSquare, Image as ImageIcon } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
  };
  
  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonialsData.length - 1 : prevIndex - 1
    );
  };
  
  useEffect(() => {
    const timer = setInterval(() => {
      nextTestimonial();
    }, 8000);
    
    return () => clearInterval(timer);
  }, []);
  
  // Calculate visible testimonials for carousel (current + next two)
  const visibleTestimonials = [];
  for (let i = 0; i < 3; i++) {
    const index = (currentIndex + i) % testimonialsData.length;
    visibleTestimonials.push(testimonialsData[index]);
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
            Based on 69 reviews from our happy travelers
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
              {testimonialsData.map((testimonial) => (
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
                          
                          {testimonial.reviewCount && (
                            <div className="flex items-center text-sm text-gray-600 gap-1">
                              <MessageSquare className="w-4 h-4" />
                              <span>{testimonial.reviewCount} reviews</span>
                              {testimonial.photoCount && (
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
          <Card className="testimonial-card overflow-hidden">
            <div className="p-6">
              <div className="flex items-start mb-4">
                <div className="mr-4">
                  <Avatar className="w-14 h-14">
                    <AvatarImage 
                      src={testimonialsData[currentIndex].image} 
                      alt={testimonialsData[currentIndex].name}
                    />
                    <AvatarFallback>{testimonialsData[currentIndex].name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-lg">{testimonialsData[currentIndex].name}</h4>
                    {testimonialsData[currentIndex].isNew && (
                      <div className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full">NEW</div>
                    )}
                  </div>
                  
                  {testimonialsData[currentIndex].reviewCount && (
                    <div className="flex items-center text-sm text-gray-600 gap-1">
                      <MessageSquare className="w-4 h-4" />
                      <span>{testimonialsData[currentIndex].reviewCount} reviews</span>
                      {testimonialsData[currentIndex].photoCount && (
                        <>
                          <span>•</span>
                          <ImageIcon className="w-4 h-4" />
                          <span>{testimonialsData[currentIndex].photoCount} photos</span>
                        </>
                      )}
                    </div>
                  )}
                  
                  {(testimonialsData[currentIndex].destination || testimonialsData[currentIndex].date) && (
                    <div className="flex items-center text-sm text-gray-600">
                      {testimonialsData[currentIndex].destination && (
                        <span className="mr-2">{testimonialsData[currentIndex].destination}</span>
                      )}
                      {testimonialsData[currentIndex].destination && testimonialsData[currentIndex].date && <span>•</span>}
                      {testimonialsData[currentIndex].date && (
                        <span className="ml-2">{testimonialsData[currentIndex].date}</span>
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
                      className={`w-5 h-5 ${i < testimonialsData[currentIndex].rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                    />
                  ))}
                </div>
              </div>
              
              <p className="text-gray-700 italic">
                "{testimonialsData[currentIndex].comment}"
              </p>
            </div>
          </Card>
          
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
