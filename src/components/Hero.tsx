
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
    title: "Discover Paradise in Bali",
    subtitle: "White sand beaches, lush landscapes, and vibrant culture",
    destination: "Bali, Indonesia"
  },
  {
    image: "https://images.unsplash.com/photo-1512632578888-169bbbc64f33",
    title: "Experience Dubai",
    subtitle: "Luxury, modernity, and desert adventures await",
    destination: "Dubai, UAE"
  },
  {
    image: "https://images.unsplash.com/photo-1528127269322-539801943592",
    title: "Explore Vietnam",
    subtitle: "Scenic beauty, delicious cuisine, and rich heritage",
    destination: "Vietnam"
  },
  {
    image: "https://images.unsplash.com/photo-1565967511849-76a60a516170",
    title: "Discover Singapore",
    subtitle: "Where tradition meets futuristic innovations",
    destination: "Singapore"
  },
  {
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4",
    title: "Experience Thailand",
    subtitle: "Tropical beaches, exotic cuisine, and ornate temples",
    destination: "Thailand"
  },
  {
    image: "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb",
    title: "Explore Malaysia",
    subtitle: "Stunning landscapes, vibrant cities, and diverse culture",
    destination: "Malaysia"
  }
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Auto slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 5000);
    
    return () => clearInterval(timer);
  }, []);
  
  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };
  
  return (
    <section className="relative w-full h-[600px] md:h-[700px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image}?auto=format&fit=crop&w=2000&q=80)` }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white px-4 max-w-4xl">
                <div className="mb-4 inline-block">
                  <span className="px-3 py-1 bg-zonekart-orange/80 rounded-full text-sm font-medium tracking-wider animate-fade-in">
                    FEATURED DESTINATION
                  </span>
                </div>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-xl lg:text-2xl mb-6 max-w-2xl mx-auto animate-fade-in drop-shadow-md">
                  {slide.subtitle}
                </p>
                <div className="flex justify-center items-center space-x-3 mb-8 animate-fade-in">
                  <span className="flex items-center backdrop-blur-sm bg-black/30 px-3 py-1 rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-zonekart-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {slide.destination}
                  </span>
                </div>
                <div className="animate-fade-in flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-zonekart-orange hover:bg-zonekart-orange/90 text-white text-lg py-6 px-8 rounded-full shadow-lg transform transition-transform hover:scale-105">
                    Explore Packages
                  </Button>
                  <Button variant="outline" className="bg-white/10 backdrop-blur-sm border-white hover:bg-white/20 text-white text-lg py-6 px-8 rounded-full shadow-lg transform transition-transform hover:scale-105">
                    Learn More
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {/* Slide indicators */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors duration-300 transform ${
              index === currentSlide ? "bg-white scale-125" : "bg-white/40"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
