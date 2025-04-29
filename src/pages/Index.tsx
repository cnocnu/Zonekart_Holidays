
import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import AboutUs from '@/components/AboutUs';
import FeaturedPackages from '@/components/FeaturedPackages';
import Testimonials from '@/components/Testimonials';
import InquiryForm from '@/components/InquiryForm';
import Footer from '@/components/Footer';
import { useQuery } from '@tanstack/react-query';
import { getTourPackages } from '@/services/tourPackageService';

const Index = () => {
  // Pre-fetch tour packages to warm up the query cache
  useQuery({
    queryKey: ['tourPackages'],
    queryFn: getTourPackages,
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      <AboutUs />
      <FeaturedPackages />
      <div id="reviews">
        <Testimonials />
      </div>
      <InquiryForm />
      <Footer />
    </div>
  );
};

export default Index;
