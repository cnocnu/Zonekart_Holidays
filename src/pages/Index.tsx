
import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import HomePackagePreview from '@/components/HomePackagePreview';
import Testimonials from '@/components/Testimonials';
import InquiryForm from '@/components/InquiryForm';
import Footer from '@/components/Footer';
import DestinationPackages from '@/components/DestinationPackages';
import SearchResults from '@/components/SearchResults';
import TravelChatbot from '@/components/ai-travel/TravelChatbot';
import { useQuery } from '@tanstack/react-query';
import { getTourPackages } from '@/services/tourPackageService';
import { getGoogleReviews } from '@/services/reviewsService';
import { searchCountriesByDestinationAndDuration, CountryDestination } from '@/services/destinationsService';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Plane, Bot, MessageSquare, Mail, MapPin, Calendar } from "lucide-react";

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
      <Navbar />
      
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
          
          {/* Main Content Tabs */}
          <div className="py-12 bg-gray-50">
            <div className="container mx-auto px-4">
              <Tabs defaultValue="packages" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-8">
                  <TabsTrigger value="packages">Travel Packages</TabsTrigger>
                  <TabsTrigger value="ai-travel" className="flex items-center gap-2">
                    <Bot className="h-4 w-4" />
                    AI Travel Assistant
                  </TabsTrigger>
                  <TabsTrigger value="reviews">Reviews</TabsTrigger>
                </TabsList>
                
                <TabsContent value="packages" className="space-y-12">
                  <HomePackagePreview />
                  <InquiryForm />
                </TabsContent>
                
                <TabsContent value="ai-travel" className="space-y-8">
                  {/* AI Travel Hero Section */}
                  <div className="bg-gradient-to-r from-zonekart-blue to-zonekart-coral text-white py-12 rounded-lg">
                    <div className="container mx-auto px-4 text-center">
                      <div className="flex items-center justify-center gap-3 mb-4">
                        <Bot className="h-10 w-10" />
                        <Plane className="h-8 w-8" />
                      </div>
                      <h1 className="text-3xl md:text-4xl font-bold mb-3">
                        AI Travel Assistant
                      </h1>
                      <p className="text-lg md:text-xl mb-4 max-w-2xl mx-auto">
                        Your intelligent companion for seamless trip planning
                      </p>
                      <p className="text-sm opacity-90 max-w-xl mx-auto">
                        Get flights, hotels, itineraries, and complete travel packages through natural conversation!
                      </p>
                    </div>
                  </div>

                  {/* Features Section */}
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <Card className="text-center p-4 hover:shadow-lg transition-shadow">
                      <CardContent className="pt-4">
                        <Plane className="h-8 w-8 text-zonekart-blue mx-auto mb-3" />
                        <h3 className="font-semibold mb-2">Flight Search</h3>
                        <p className="text-gray-600 text-sm">
                          Find the best flights with real-time prices
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="text-center p-4 hover:shadow-lg transition-shadow">
                      <CardContent className="pt-4">
                        <MapPin className="h-8 w-8 text-zonekart-coral mx-auto mb-3" />
                        <h3 className="font-semibold mb-2">Hotel Booking</h3>
                        <p className="text-gray-600 text-sm">
                          Perfect accommodations for your stay
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="text-center p-4 hover:shadow-lg transition-shadow">
                      <CardContent className="pt-4">
                        <Calendar className="h-8 w-8 text-zonekart-blue mx-auto mb-3" />
                        <h3 className="font-semibold mb-2">Itinerary Planning</h3>
                        <p className="text-gray-600 text-sm">
                          Personalized day-by-day travel plans
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="text-center p-4 hover:shadow-lg transition-shadow">
                      <CardContent className="pt-4">
                        <Mail className="h-8 w-8 text-zonekart-coral mx-auto mb-3" />
                        <h3 className="font-semibold mb-2">Email Delivery</h3>
                        <p className="text-gray-600 text-sm">
                          Complete travel plans via email
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Chat Interface Container */}
                  <div className="max-w-4xl mx-auto">
                    <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
                      Start Planning Your Trip
                    </h2>
                    <div className="h-[600px]">
                      <TravelChatbot />
                    </div>
                  </div>

                  {/* Example Queries */}
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Try These Examples</h3>
                    <div className="grid md:grid-cols-3 gap-3 max-w-3xl mx-auto">
                      <Card className="p-3 hover:shadow-md transition-shadow cursor-pointer bg-white">
                        <CardContent className="p-0">
                          <MessageSquare className="h-5 w-5 text-zonekart-blue mb-2" />
                          <p className="text-sm font-medium">"Plan a 5-day trip to Paris"</p>
                        </CardContent>
                      </Card>
                      
                      <Card className="p-3 hover:shadow-md transition-shadow cursor-pointer bg-white">
                        <CardContent className="p-0">
                          <MessageSquare className="h-5 w-5 text-zonekart-coral mb-2" />
                          <p className="text-sm font-medium">"Find flights from Mumbai to Dubai"</p>
                        </CardContent>
                      </Card>
                      
                      <Card className="p-3 hover:shadow-md transition-shadow cursor-pointer bg-white">
                        <CardContent className="p-0">
                          <MessageSquare className="h-5 w-5 text-zonekart-blue mb-2" />
                          <p className="text-sm font-medium">"Book hotels in Bangkok for 3 nights"</p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="reviews">
                  <div id="reviews">
                    <Testimonials />
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </>
      ) : (
        <DestinationPackages selectedDestination={selectedDestination} />
      )}
      
      <Footer />
    </div>
  );
};

export default Index;
