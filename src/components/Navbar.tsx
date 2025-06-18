
import React, { useState, useEffect } from 'react';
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
import BookWithExpert from "./BookWithExpert";
import { getCountryPackages } from "@/services/countryPackageService";
import DestinationPackages from "./DestinationPackages";

interface NavbarProps {
  onDestinationSelect?: (destination: string) => void;
}

const Navbar = ({ onDestinationSelect }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('destinations');
  const [selectedDestination, setSelectedDestination] = useState('all');
  const [countries, setCountries] = useState<string[]>([]);
  const [isLoadingCountries, setIsLoadingCountries] = useState(false);

  // Fetch countries from database
  useEffect(() => {
    const fetchCountries = async () => {
      setIsLoadingCountries(true);
      try {
        const countryPackages = await getCountryPackages();
        const uniqueCountries = [...new Set(countryPackages.map(pkg => pkg.name))];
        setCountries(uniqueCountries);
      } catch (error) {
        console.error('Error fetching countries:', error);
      } finally {
        setIsLoadingCountries(false);
      }
    };

    fetchCountries();
  }, []);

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
    } else if (tabId === 'destinations') {
      // Reset to show all destinations when clicking the main tab
      setSelectedDestination('all');
      if (onDestinationSelect) {
        onDestinationSelect('all');
      }
    }
  };

  const handleDestinationSelect = (destination: string) => {
    setSelectedDestination(destination);
    setActiveTab('destinations');
    if (onDestinationSelect) {
      onDestinationSelect(destination);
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
                <div key={tab.id}>
                  {tab.id === 'destinations' ? (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button
                          className={cn(
                            "flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                            activeTab === tab.id
                              ? "bg-zonekart-blue text-white shadow-lg"
                              : "text-zonekart-dark-gray hover:bg-zonekart-blue/10 hover:text-zonekart-blue"
                          )}
                        >
                          <tab.icon className="h-4 w-4" />
                          <span>{getDestinationDisplayName()}</span>
                          <ChevronDown className="h-4 w-4 ml-1" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="bg-white border border-gray-200 shadow-lg rounded-lg z-50 min-w-[200px]">
                        <DropdownMenuItem 
                          onClick={() => handleDestinationSelect('all')}
                          className="hover:bg-zonekart-blue/10 cursor-pointer"
                        >
                          All Destinations
                        </DropdownMenuItem>
                        {isLoadingCountries ? (
                          <DropdownMenuItem className="text-gray-500 cursor-default">
                            Loading countries...
                          </DropdownMenuItem>
                        ) : (
                          countries.map((country) => (
                            <DropdownMenuItem 
                              key={country}
                              onClick={() => handleDestinationSelect(country)}
                              className="hover:bg-zonekart-blue/10 cursor-pointer"
                            >
                              {country}
                            </DropdownMenuItem>
                          ))
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    <button
                      onClick={() => handleTabClick(tab.id)}
                      className={cn(
                        "flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                        activeTab === tab.id
                          ? "bg-zonekart-blue text-white shadow-lg"
                          : "text-zonekart-dark-gray hover:bg-zonekart-blue/10 hover:text-zonekart-blue"
                      )}
                    >
                      <tab.icon className="h-4 w-4" />
                      <span>{tab.label}</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
            
            {/* Enhanced Call to action */}
            <div className="hidden lg:flex items-center space-x-4">
              <BookWithExpert triggerClassName="bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105" />
              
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
                  <div key={tab.id}>
                    {tab.id === 'destinations' ? (
                      <div>
                        <button
                          onClick={() => handleTabClick(tab.id)}
                          className={cn(
                            "w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300",
                            activeTab === tab.id
                              ? "bg-zonekart-blue text-white shadow-lg"
                              : "text-zonekart-dark-gray hover:bg-zonekart-blue/10 hover:text-zonekart-blue"
                          )}
                        >
                          <div className="flex items-center space-x-3">
                            <tab.icon className="h-4 w-4" />
                            <span>{getDestinationDisplayName()}</span>
                          </div>
                          <ChevronDown className="h-4 w-4" />
                        </button>
                        {activeTab === 'destinations' && (
                          <div className="mt-2 ml-4 space-y-1">
                            <button
                              onClick={() => handleDestinationSelect('all')}
                              className={cn(
                                "w-full text-left px-4 py-2 rounded-lg text-sm transition-all duration-300",
                                selectedDestination === 'all'
                                  ? "bg-zonekart-blue/20 text-zonekart-blue"
                                  : "text-zonekart-dark-gray hover:bg-zonekart-blue/10"
                              )}
                            >
                              All Destinations
                            </button>
                            {isLoadingCountries ? (
                              <div className="px-4 py-2 text-sm text-gray-500">
                                Loading countries...
                              </div>
                            ) : (
                              countries.map((country) => (
                                <button
                                  key={country}
                                  onClick={() => handleDestinationSelect(country)}
                                  className={cn(
                                    "w-full text-left px-4 py-2 rounded-lg text-sm transition-all duration-300",
                                    selectedDestination === country
                                      ? "bg-zonekart-blue/20 text-zonekart-blue"
                                      : "text-zonekart-dark-gray hover:bg-zonekart-blue/10"
                                  )}
                                >
                                  {country}
                                </button>
                              ))
                            )}
                          </div>
                        )}
                      </div>
                    ) : (
                      <button
                        onClick={() => handleTabClick(tab.id)}
                        className={cn(
                          "w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300",
                          activeTab === tab.id
                            ? "bg-zonekart-blue text-white shadow-lg"
                            : "text-zonekart-dark-gray hover:bg-zonekart-blue/10 hover:text-zonekart-blue"
                        )}
                      >
                        <tab.icon className="h-4 w-4" />
                        <span>{tab.label}</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="pt-4 border-t border-gray-100 space-y-3">
                <BookWithExpert triggerClassName="w-full bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral text-white shadow-lg" />
              </div>
            </div>
          </div>
        )}
      </header>
      
      {/* Conditionally render sections based on active tab */}
      {activeTab === 'booking' && <MyBooking />}
      {activeTab === 'group' && <OrganizeGroup />}
      {activeTab === 'destinations' && <DestinationPackages selectedDestination={selectedDestination} />}
    </>
  );
};

export default Navbar;
