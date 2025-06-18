
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { MapPin, Star, Users, Calendar, Search } from 'lucide-react';

const slides = [
  {
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
    title: "Your Perfect Journey Awaits",
    subtitle: "Discover amazing destinations with curated travel experiences",
    destination: "Explore the World",
    rating: 4.8,
    experiences: "1,200+ Experiences"
  },
  {
    image: "https://images.unsplash.com/photo-1512632578888-169bbbc64f33",
    title: "Luxury Meets Adventure",
    subtitle: "Premium travel experiences crafted just for you",
    destination: "Dubai, UAE",
    rating: 4.9,
    experiences: "800+ Experiences"
  },
  {
    image: "https://images.unsplash.com/photo-1528127269322-539801943592",
    title: "Unforgettable Memories",
    subtitle: "Create lasting memories with our expertly planned tours",
    destination: "Vietnam",
    rating: 4.7,
    experiences: "950+ Experiences"
  }
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Auto slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 6000);
    
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setIsLoaded(true);
  }, []);
  
  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const handleSearch = () => {
    console.log('Searching for:', searchQuery);
    // Add search functionality here
  };
  
  return (
    <section className="relative w-full h-[600px] md:h-[700px] lg:h-[800px] overflow-hidden">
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
            {/* Modern gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"></div>
            
            {/* Main content - Centered search focus */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white px-6 max-w-4xl w-full">
                
                {/* Main title */}
                <h1 className={`text-3xl md:text-5xl lg:text-6xl font-display font-bold mb-4 transform transition-all duration-700 delay-300 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                } drop-shadow-2xl leading-tight`}>
                  {slide.title}
                </h1>

                {/* Subtitle */}
                <p className={`text-lg md:text-xl lg:text-2xl mb-8 max-w-2xl mx-auto transform transition-all duration-700 delay-500 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                } drop-shadow-lg font-light leading-relaxed`}>
                  {slide.subtitle}
                </p>

                {/* Prominent Search Bar - TripFactory Style */}
                <div className={`mb-8 transform transition-all duration-700 delay-700 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}>
                  <div className="max-w-2xl mx-auto">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                        <Search className="h-6 w-6 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-16 pr-32 py-5 text-lg border-0 rounded-full bg-white/95 backdrop-blur-sm text-gray-800 placeholder-gray-500 focus:ring-4 focus:ring-zonekart-blue/30 focus:outline-none shadow-2xl"
                        placeholder="Where would you like to go? Search destinations, packages..."
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                      />
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                        <Button 
                          onClick={handleSearch}
                          className="bg-zonekart-coral hover:bg-zonekart-sunset text-white rounded-full px-8 py-3 font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                          Search
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Action Buttons */}
                <div className={`flex flex-col sm:flex-row gap-4 justify-center mb-8 transform transition-all duration-700 delay-900 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}>
                  <Button className="bg-white/20 backdrop-blur-md border-2 border-white/30 hover:bg-white/30 text-white font-semibold py-4 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 text-lg">
                    <Calendar className="h-5 w-5 mr-2" />
                    Plan Your Trip
                  </Button>
                  <Button className="bg-transparent border-2 border-white/50 hover:bg-white/10 text-white font-semibold py-4 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 text-lg">
                    <MapPin className="h-5 w-5 mr-2" />
                    Explore Packages
                  </Button>
                </div>

                {/* Trust indicators - Minimalist */}
                <div className={`flex justify-center space-x-8 text-sm transform transition-all duration-700 delay-1100 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}>
                  <div className="text-center">
                    <div className="text-white/90">
                      <span className="font-bold text-xl">50K+</span>
                      <br />
                      <span className="text-xs uppercase tracking-wide">Happy Travelers</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-white/90">
                      <span className="font-bold text-xl">4.8★</span>
                      <br />
                      <span className="text-xs uppercase tracking-wide">Average Rating</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-white/90">
                      <span className="font-bold text-xl">24/7</span>
                      <br />
                      <span className="text-xs uppercase tracking-wide">Support</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {/* Minimalist slide indicators */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? "w-8 h-2 bg-white" 
                : "w-2 h-2 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Navigation arrows - Clean style */}
      <div className="hidden md:block">
        <button
          onClick={() => goToSlide(currentSlide > 0 ? currentSlide - 1 : slides.length - 1)}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-white/10 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white/20 transition-all duration-300"
          aria-label="Previous slide"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={() => goToSlide(currentSlide < slides.length - 1 ? currentSlide + 1 : 0)}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-white/10 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white/20 transition-all duration-300"
          aria-label="Next slide"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Hero;
