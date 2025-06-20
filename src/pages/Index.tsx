
import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import AboutUs from '@/components/AboutUs';
import HomePackagePreview from '@/components/HomePackagePreview';
import Testimonials from '@/components/Testimonials';
import InquiryForm from '@/components/InquiryForm';
import Footer from '@/components/Footer';
import DestinationPackages from '@/components/DestinationPackages';
import SearchResults from '@/components/SearchResults';
import { useQuery } from '@tanstack/react-query';
import { getTourPackages } from '@/services/tourPackageService';
import { getGoogleReviews } from '@/services/reviewsService';
import { searchCountriesByDestinationAndDuration, CountryDestination } from '@/services/destinationsService';

const Index = () => {
  const [selectedDestination, setSelectedDestination] = useState<string>('all');
  const [showMainContent, setShowMainContent] = useState(true);
  const [searchResults, setSearchResults] = useState<CountryDestination[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchDuration, setSearchDuration] = useState<string>('');
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Handle destination selection from navbar
  const handleDestinationSelect = (destination: string) => {
    setSelectedDestination(destination);
    setShowMainContent(destination === 'all');
    setShowSearchResults(false);
  };

  // Handle search from hero search bar
  const handleSearch = async (destination: string, duration: string) => {
    if (!destination || !duration) return;
    
    setIsSearching(true);
    setSearchQuery(destination);
    setSearchDuration(duration);
    
    try {
      const results = await searchCountriesByDestinationAndDuration(destination, duration);
      setSearchResults(results);
      setShowSearchResults(true);
      setShowMainContent(false);
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  // Pre-fetch tour packages to warm up the query cache
  useQuery({
    queryKey: ['tourPackages'],
    queryFn: getTourPackages,
  });

  // Pre-fetch Google reviews with better error handling
  useQuery({
    queryKey: ['googleReviews'],
    queryFn: getGoogleReviews,
    retry: 3,
    staleTime: 5 * 60 * 1000, // 5 minutes
    meta: {
      onError: (err) => {
        console.error('Error pre-fetching reviews:', err);
        // We don't show a toast here as the Testimonials component will handle that
      }
    }
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onDestinationSelect={handleDestinationSelect} />
      
      {showSearchResults ? (
        <SearchResults 
          results={searchResults}
          searchQuery={searchQuery}
          duration={searchDuration}
          loading={isSearching}
        />
      ) : showMainContent ? (
        <>
          <Hero onSearch={handleSearch} />
          <AboutUs />
          <HomePackagePreview />
          <div id="reviews">
            <Testimonials />
          </div>
          <InquiryForm />
        </>
      ) : (
        <DestinationPackages selectedDestination={selectedDestination} />
      )}
      
      <Footer />
    </div>
  );
};

export default Index;
