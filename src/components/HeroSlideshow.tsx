
import React, { useState, useEffect } from 'react';

const slides = [
  {
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
    title: "Book Your Perfect Holiday",
    subtitle: "Choose trips from our collection and plan your perfect trip",
    destination: "Bali, Indonesia",
    rating: 4.8,
    experiences: "1,200+ Experiences"
  },
  {
    image: "https://images.unsplash.com/photo-1512632578888-169bbbc64f33",
    title: "Experience Dubai",
    subtitle: "Luxury, modernity, and desert adventures await",
    destination: "Dubai, UAE",
    rating: 4.9,
    experiences: "800+ Experiences"
  },
  {
    image: "https://images.unsplash.com/photo-1528127269322-539801943592",
    title: "Explore Vietnam",
    subtitle: "Scenic beauty, delicious cuisine, and rich heritage",
    destination: "Vietnam",
    rating: 4.7,
    experiences: "950+ Experiences"
  },
  {
    image: "https://images.unsplash.com/photo-1565967511849-76a60a516170",
    title: "Discover Singapore",
    subtitle: "Where tradition meets futuristic innovations",
    destination: "Singapore",
    rating: 4.8,
    experiences: "600+ Experiences"
  },
  {
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4",
    title: "Experience Thailand",
    subtitle: "Tropical beaches, exotic cuisine, and ornate temples",
    destination: "Thailand",
    rating: 4.9,
    experiences: "1,500+ Experiences"
  },
  {
    image: "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb",
    title: "Explore Malaysia",
    subtitle: "Stunning landscapes, vibrant cities, and diverse culture",
    destination: "Malaysia",
    rating: 4.6,
    experiences: "700+ Experiences"
  }
];

const HeroSlideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Auto slide effect - isolated from parent component
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 6000);
    
    return () => clearInterval(timer);
  }, []);
  
  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };
  
  return (
    <>
      {/* Background slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute top-0 left-0 w-full h-full transition-all duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        >
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image}?auto=format&fit=crop&w=2400&q=80)` }}
          >
            {/* Enhanced gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/30 to-black/60"></div>
          </div>
        </div>
      ))}
      
      {/* Enhanced slide indicators */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center space-x-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`relative overflow-hidden rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? "w-12 h-3 bg-white" 
                : "w-3 h-3 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          >
            {index === currentSlide && (
              <div className="absolute inset-0 bg-white rounded-full animate-scale-in"></div>
            )}
          </button>
        ))}
      </div>

      {/* Navigation arrows for desktop */}
      <div className="hidden md:block">
        <button
          onClick={() => goToSlide(currentSlide > 0 ? currentSlide - 1 : slides.length - 1)}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 glass-effect p-3 rounded-full text-white hover:bg-white/20 transition-all duration-300 z-10"
          aria-label="Previous slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={() => goToSlide(currentSlide < slides.length - 1 ? currentSlide + 1 : 0)}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 glass-effect p-3 rounded-full text-white hover:bg-white/20 transition-all duration-300 z-10"
          aria-label="Next slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </>
  );
};

export default HeroSlideshow;
