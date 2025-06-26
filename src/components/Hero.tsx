
import React, { useState, useEffect } from 'react';
import HeroSearchBar from './HeroSearchBar';
import HeroSlideshow from './HeroSlideshow';

interface HeroProps {
  onSearch?: (destination: string, duration: string) => void;
}

const Hero = ({ onSearch }: HeroProps) => {
  return (
    <section className="relative w-full h-[700px] md:h-[800px] lg:h-[900px] overflow-hidden">
      {/* Background slideshow - completely separate from search bar */}
      <HeroSlideshow />
      
      {/* Search bar overlay - independent of slideshow */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div className="text-center text-white px-6 max-w-5xl mb-8 pointer-events-none">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 drop-shadow-2xl leading-tight animate-fade-in">
            Book Your Perfect Holiday
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl mb-8 max-w-3xl mx-auto drop-shadow-lg font-light leading-relaxed animate-fade-in">
            Choose trips from our collection and plan your perfect trip
          </p>
        </div>

        {/* Search Bar - independent component with pointer events enabled */}
        <div className="w-full max-w-6xl px-4 pointer-events-auto">
          <HeroSearchBar onSearch={onSearch} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
