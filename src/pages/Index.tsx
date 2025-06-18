
import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import AboutUs from '@/components/AboutUs';
import HomePackagePreview from '@/components/HomePackagePreview';
import Testimonials from '@/components/Testimonials';
import InquiryForm from '@/components/InquiryForm';
import Footer from '@/components/Footer';
import DestinationPackages from '@/components/DestinationPackages';
import { useQuery } from '@tanstack/react-query';
import { getTourPackages } from '@/services/tourPackageService';
import { getGoogleReviews } from '@/services/reviewsService';

const Index = () => {
  const [selectedDestination, setSelectedDestination] = useState<string>('all');
  const [showMainContent, setShowMainContent] = useState(true);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Handle destination selection
  const handleDestinationSelect = (destination: string) => {
    setSelectedDestination(destination);
    // Show main content only when "all" is selected
    setShowMainContent(destination === 'all');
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
      {showMainContent ? (
        <>
          <Hero />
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
