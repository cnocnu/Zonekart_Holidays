
import React, { useState, useEffect } from 'react';
import { testimonialsData } from '@/data/testimonialsData';
import { Card } from '@/components/ui/card';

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
    <section id="testimonials" className="section-padding bg-zonekart-blue/5">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">
            What Our <span className="gradient-text">Travelers Say</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from our happy travelers about their unforgettable experiences with Zonekart Holidays.
          </p>
        </div>
        
        <div className="relative">
          {/* Desktop Carousel */}
          <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleTestimonials.map((testimonial, index) => (
              <Card key={testimonial.id} className="testimonial-card overflow-hidden">
                <div className="flex items-start mb-4">
                  <div className="mr-4">
                    <div className="w-14 h-14 rounded-full overflow-hidden">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{testimonial.name}</h4>
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="mr-2">{testimonial.destination}</span>
                      <span>•</span>
                      <span className="ml-2">{testimonial.date}</span>
                    </div>
                  </div>
                </div>
                
                <div className="mb-3">
                  <div className="flex mb-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${i < testimonial.rating ? "text-yellow-400" : "text-gray-300"}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                
                <p className="text-gray-700 italic">
                  "{testimonial.comment}"
                </p>
              </Card>
            ))}
          </div>
          
          {/* Mobile Carousel (Single Item) */}
          <div className="md:hidden">
            <Card className="testimonial-card overflow-hidden">
              <div className="flex items-start mb-4">
                <div className="mr-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden">
                    <img 
                      src={testimonialsData[currentIndex].image} 
                      alt={testimonialsData[currentIndex].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-lg">{testimonialsData[currentIndex].name}</h4>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="mr-2">{testimonialsData[currentIndex].destination}</span>
                    <span>•</span>
                    <span className="ml-2">{testimonialsData[currentIndex].date}</span>
                  </div>
                </div>
              </div>
              
              <div className="mb-3">
                <div className="flex mb-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < testimonialsData[currentIndex].rating ? "text-yellow-400" : "text-gray-300"}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              
              <p className="text-gray-700 italic">
                "{testimonialsData[currentIndex].comment}"
              </p>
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
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
