
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Search, Phone, LogIn, ChevronDown, Globe, Users, Star, MessageSquare, BookOpen, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import MyBooking from "./MyBooking";
import OrganizeGroup from "./OrganizeGroup";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('destinations');
  const [selectedDestination, setSelectedDestination] = useState('all');
  

  const destinations = [
    { name: "Bali", image: "/lovable-uploads/a96b3a1f-f8b1-4c57-92be-064e06897087.png", packages: 15, rating: 4.8 },
    { name: "Singapore", image: "/lovable-uploads/a96b3a1f-f8b1-4c57-92be-064e06897087.png", packages: 12, rating: 4.9 },
    { name: "Thailand", image: "/lovable-uploads/a96b3a1f-f8b1-4c57-92be-064e06897087.png", packages: 18, rating: 4.7 },
    { name: "Vietnam", image: "/lovable-uploads/a96b3a1f-f8b1-4c57-92be-064e06897087.png", packages: 10, rating: 4.6 },
    { name: "Armenia", image: "/lovable-uploads/a96b3a1f-f8b1-4c57-92be-064e06897087.png", packages: 8, rating: 4.5 },
  ];

  const tabs = [
    { id: 'destinations', label: 'All Destinations', icon: MapPin },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquare },
    { id: 'booking', label: 'My Booking', icon: BookOpen },
    { id: 'group', label: 'Organize a Group', icon: UsersRound },
  ];

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    if (tabId === 'testimonials') {
      // Scroll to testimonials section
      const testimonialsSection = document.getElementById('testimonials');
      if (testimonialsSection) {
        testimonialsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleDestinationSelect = (destination: string) => {
    setSelectedDestination(destination);
    setActiveTab('destinations');
  };

  const getSearchPlaceholder = () => {
    if (activeTab === 'destinations') {
      if (selectedDestination === 'all') {
        return 'Search destinations, packages...';
      } else {
        return `Search ${selectedDestination} packages...`;
      }
    }
    switch (activeTab) {
      case 'testimonials':
        return 'Search reviews, destinations...';
      case 'booking':
        return 'Search bookings...';
      case 'group':
        return 'Search group packages...';
      default:
        return 'Search destinations, packages...';
    }
  };

  const getDestinationDisplayName = () => {
    if (selectedDestination === 'all') {
      return 'All Destinations';
    }
    return selectedDestination;
  };
  
  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100">
        
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Enhanced Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center group">
                <div className="relative">
                  <img 
                    src="/lovable-uploads/243208b5-9e0c-4eed-b874-d03fed7696f2.png" 
                    alt="Zonekart Holidays Logo" 
                    className="h-10 w-10 mr-3 transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-zonekart-coral to-zonekart-sunset rounded-full opacity-80 animate-pulse"></div>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold bg-gradient-to-r from-zonekart-blue to-zonekart-teal bg-clip-text text-transparent">
                    Zone<span className="bg-gradient-to-r from-zonekart-coral to-zonekart-sunset bg-clip-text text-transparent">kart</span>
                  </span>
                  <span className="text-xs text-zonekart-dark-gray font-medium -mt-1">Holidays</span>
                </div>
              </Link>
            </div>

            {/* Navigation Tabs - Desktop */}
            <div className="hidden lg:flex items-center space-x-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={cn(
                    "flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                    activeTab === tab.id
                      ? "bg-zonekart-blue text-white shadow-lg"
                      : "text-zonekart-dark-gray hover:bg-zonekart-blue/10 hover:text-zonekart-blue"
                  )}
                >
                  <tab.icon className="h-4 w-4" />
                  <span>{tab.id === 'destinations' ? getDestinationDisplayName() : tab.label}</span>
                  {tab.id === 'destinations' && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <ChevronDown className="h-4 w-4 ml-1" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="bg-white border border-gray-200 shadow-lg rounded-lg z-50">
                        <DropdownMenuItem 
                          onClick={() => handleDestinationSelect('all')}
                          className="hover:bg-zonekart-blue/10 cursor-pointer"
                        >
                          All Destinations
                        </DropdownMenuItem>
                        {destinations.map((destination) => (
                          <DropdownMenuItem 
                            key={destination.name}
                            onClick={() => handleDestinationSelect(destination.name)}
                            className="hover:bg-zonekart-blue/10 cursor-pointer"
                          >
                            {destination.name}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </button>
              ))}
            </div>
            
            {/* Enhanced Call to action */}
            <div className="hidden lg:flex items-center space-x-4">
              <Button className="bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <MapPin className="mr-2 h-4 w-4" /> 
                Book with Expert
              </Button>
              
              <Link to="/admin/login">
                <Button variant="outline" className="border-2 border-zonekart-blue/20 text-zonekart-blue hover:bg-zonekart-blue hover:text-white hover:border-zonekart-blue transition-all duration-300">
                  <LogIn className="mr-2 h-4 w-4" /> 
                  Admin
                </Button>
              </Link>
            </div>
            
            {/* Enhanced Mobile menu button */}
            <div className="lg:hidden flex items-center space-x-3">
              <Link to="/admin/login">
                <Button variant="outline" size="sm" className="border-zonekart-blue/20 text-zonekart-blue hover:bg-zonekart-blue/10">
                  <LogIn className="mr-1 h-3 w-3" /> Admin
                </Button>
              </Link>
              <button
                type="button"
                className="inline-flex items-center justify-center p-2 rounded-lg text-zonekart-dark-gray hover:text-zonekart-blue hover:bg-zonekart-blue/10 focus:outline-none transition-all duration-300"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* Enhanced Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white/95 backdrop-blur-md">
            <div className="px-4 pt-4 pb-6 space-y-2">
              {/* Mobile Tab Navigation */}
              <div className="space-y-2 mb-4">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => handleTabClick(tab.id)}
                    className={cn(
                      "w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300",
                      activeTab === tab.id
                        ? "bg-zonekart-blue text-white shadow-lg"
                        : "text-zonekart-dark-gray hover:bg-zonekart-blue/10 hover:text-zonekart-blue"
                    )}
                  >
                    <tab.icon className="h-4 w-4" />
                    <span>{tab.id === 'destinations' ? getDestinationDisplayName() : tab.label}</span>
                  </button>
                ))}
              </div>
              
              <div className="pt-4 border-t border-gray-100 space-y-3">
                <Button className="w-full bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral text-white shadow-lg">
                  <MapPin className="mr-2 h-4 w-4" /> Book with Expert
                </Button>
              </div>
            </div>
          </div>
        )}
        
        {/* Enhanced Search bar - only show for destinations tab */}
        {activeTab === 'destinations' && (
          <div className="bg-gradient-to-r from-zonekart-light-blue/5 to-zonekart-teal/5 border-t border-gray-100">
            <div className="container mx-auto px-4 py-4">
              {/* Search and Filters */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center space-x-3 flex-grow">
                  <div className="relative rounded-xl shadow-sm flex-grow max-w-md group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Search className="h-5 w-5 text-zonekart-blue" />
                    </div>
                    <input
                      type="text"
                      className="form-input block w-full pl-12 pr-4 py-3 text-sm border-2 border-gray-100 rounded-xl focus:ring-2 focus:ring-zonekart-blue/20 focus:border-zonekart-blue transition-all duration-300 bg-white/80 backdrop-blur-sm group-hover:border-zonekart-blue/30"
                      placeholder={getSearchPlaceholder()}
                    />
                  </div>
                </div>
                
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center space-x-2 text-sm bg-white/60 backdrop-blur-sm rounded-lg px-3 py-2 border border-gray-100">
                    <Calendar className="h-4 w-4 text-zonekart-coral" />
                    <select className="form-select border-0 bg-transparent focus:ring-0 py-0 pl-0 pr-7 text-sm focus:border-transparent font-medium">
                      <option>Any Month</option>
                      <option>April - June 2025</option>
                      <option>July - September 2025</option>
                      <option>October - December 2025</option>
                      <option>January - March 2026</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
      
      {/* Conditionally render sections based on active tab */}
      {activeTab === 'booking' && <MyBooking />}
      {activeTab === 'group' && <OrganizeGroup />}
    </>
  );
};

export default Navbar;
