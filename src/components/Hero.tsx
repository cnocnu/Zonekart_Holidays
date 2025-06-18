
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { MapPin, Star, Users, Calendar } from 'lucide-react';

const slides = [
  {
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
    title: "Discover Paradise in Bali",
    subtitle: "White sand beaches, lush landscapes, and vibrant culture",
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

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Auto slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 6000); // Slower transition for better UX
    
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setIsLoaded(true);
  }, []);
  
  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };
  
  return (
    <section className="relative w-full h-[700px] md:h-[800px] lg:h-[900px] overflow-hidden">
      {/* Background slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute top-0 left-0 w-full h-full transition-all duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
          }`}
        >
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image}?auto=format&fit=crop&w=2400&q=80)` }}
          >
            {/* Enhanced gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/30 to-black/60"></div>
            
            {/* Main content */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white px-6 max-w-5xl">
                {/* Destination badge */}
                <div className={`mb-6 inline-block transform transition-all duration-700 delay-300 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}>
                  <div className="travel-badge">
                    <Star className="h-4 w-4 mr-2 text-yellow-300 fill-current" />
                    FEATURED DESTINATION
                    <div className="ml-3 flex items-center">
                      <span className="text-yellow-300 mr-1">{slide.rating}</span>
                      <Users className="h-3 w-3 ml-2 mr-1" />
                      <span className="text-xs">{slide.experiences}</span>
                    </div>
                  </div>
                </div>

                {/* Main title */}
                <h1 className={`text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 transform transition-all duration-700 delay-500 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                } drop-shadow-2xl leading-tight`}>
                  {slide.title}
                </h1>

                {/* Subtitle */}
                <p className={`text-lg md:text-xl lg:text-2xl mb-8 max-w-3xl mx-auto transform transition-all duration-700 delay-700 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                } drop-shadow-lg font-light leading-relaxed`}>
                  {slide.subtitle}
                </p>

                {/* Location info */}
                <div className={`flex justify-center items-center mb-10 transform transition-all duration-700 delay-900 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}>
                  <div className="glass-effect px-6 py-3">
                    <div className="flex items-center text-white">
                      <MapPin className="h-5 w-5 mr-2 text-zonekart-coral" />
                      <span className="font-medium text-lg">{slide.destination}</span>
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className={`flex flex-col sm:flex-row gap-4 justify-center transform transition-all duration-700 delay-1100 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}>
                  <Button className="btn-primary text-lg py-4 px-10 h-auto">
                    <Calendar className="h-5 w-5 mr-2" />
                    Explore Packages
                  </Button>
                  <Button className="btn-secondary text-lg py-4 px-10 h-auto">
                    <MapPin className="h-5 w-5 mr-2" />
                    Learn More
                  </Button>
                </div>

                {/* Trust indicators */}
                <div className={`mt-12 flex justify-center space-x-8 text-sm transform transition-all duration-700 delay-1300 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}>
                  <div className="glass-effect px-4 py-2">
                    <div className="text-white/90">
                      <span className="font-bold text-lg">50K+</span>
                      <br />
                      <span className="text-xs">Happy Travelers</span>
                    </div>
                  </div>
                  <div className="glass-effect px-4 py-2">
                    <div className="text-white/90">
                      <span className="font-bold text-lg">4.8★</span>
                      <br />
                      <span className="text-xs">Average Rating</span>
                    </div>
                  </div>
                  <div className="glass-effect px-4 py-2">
                    <div className="text-white/90">
                      <span className="font-bold text-lg">24/7</span>
                      <br />
                      <span className="text-xs">Support</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {/* Enhanced slide indicators */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center space-x-3">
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
          className="absolute left-6 top-1/2 transform -translate-y-1/2 glass-effect p-3 rounded-full text-white hover:bg-white/20 transition-all duration-300"
          aria-label="Previous slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={() => goToSlide(currentSlide < slides.length - 1 ? currentSlide + 1 : 0)}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 glass-effect p-3 rounded-full text-white hover:bg-white/20 transition-all duration-300"
          aria-label="Next slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Hero;
