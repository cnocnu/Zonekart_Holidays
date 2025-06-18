
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Search, Phone, LogIn, ChevronDown, Globe, Users, Star, MessageSquare, BookOpen, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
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

  const services = [
    { name: "Custom Packages", description: "Tailored travel experiences just for you", icon: Users },
    { name: "Group Tours", description: "Join fellow travelers on amazing adventures", icon: Globe },
    { name: "Luxury Travel", description: "Premium experiences with world-class service", icon: Star },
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
            
            {/* Enhanced Desktop Navigation with Dropdown Menus */}
            <nav className="hidden lg:flex items-center">
              <NavigationMenu>
                <NavigationMenuList className="space-x-2">
                  <NavigationMenuItem>
                    <Link to="/" className="px-4 py-2 text-zonekart-dark-gray hover:text-zonekart-blue transition-colors duration-300 font-medium rounded-lg hover:bg-zonekart-blue/5">
                      Home
                    </Link>
                  </NavigationMenuItem>
                  
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="px-4 py-2 text-zonekart-dark-gray hover:text-zonekart-blue transition-colors duration-300 font-medium bg-transparent hover:bg-zonekart-blue/5">
                      Destinations
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="grid gap-3 p-6 w-[600px] grid-cols-2">
                        <div className="col-span-2 mb-4">
                          <h3 className="text-lg font-semibold text-zonekart-dark-gray mb-2">Popular Destinations</h3>
                          <p className="text-sm text-gray-600">Discover amazing places around the world</p>
                        </div>
                        {destinations.map((destination) => (
                          <NavigationMenuLink key={destination.name} asChild>
                            <Link
                              to={`/country/${destination.name.toLowerCase()}`}
                              className="block select-none space-y-1 rounded-lg p-3 leading-none no-underline outline-none transition-colors hover:bg-zonekart-light-blue/10 hover:text-zonekart-blue group"
                            >
                              <div className="flex items-center space-x-3">
                                <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                                  <img 
                                    src={destination.image} 
                                    alt={destination.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                  />
                                </div>
                                <div className="flex-1">
                                  <div className="text-sm font-medium leading-none mb-1">{destination.name}</div>
                                  <div className="flex items-center space-x-2 text-xs text-gray-600">
                                    <span>{destination.packages} packages</span>
                                    <span>•</span>
                                    <div className="flex items-center">
                                      <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                                      <span>{destination.rating}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </Link>
                          </NavigationMenuLink>
                        ))}
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="px-4 py-2 text-zonekart-dark-gray hover:text-zonekart-blue transition-colors duration-300 font-medium bg-transparent hover:bg-zonekart-blue/5">
                      Services
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="grid gap-3 p-6 w-[400px]">
                        <div className="mb-4">
                          <h3 className="text-lg font-semibold text-zonekart-dark-gray mb-2">Our Services</h3>
                          <p className="text-sm text-gray-600">Everything you need for the perfect trip</p>
                        </div>
                        {services.map((service) => (
                          <NavigationMenuLink key={service.name} asChild>
                            <a
                              href="#"
                              className="block select-none space-y-1 rounded-lg p-3 leading-none no-underline outline-none transition-colors hover:bg-zonekart-light-blue/10 hover:text-zonekart-blue group"
                            >
                              <div className="flex items-start space-x-3">
                                <div className="mt-1">
                                  <service.icon className="h-5 w-5 text-zonekart-coral" />
                                </div>
                                <div>
                                  <div className="text-sm font-medium leading-none mb-1">{service.name}</div>
                                  <p className="text-xs text-gray-600 leading-snug">{service.description}</p>
                                </div>
                              </div>
                            </a>
                          </NavigationMenuLink>
                        ))}
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                  
                  <NavigationMenuItem>
                    <Link to="#about" className="px-4 py-2 text-zonekart-dark-gray hover:text-zonekart-blue transition-colors duration-300 font-medium rounded-lg hover:bg-zonekart-blue/5">
                      About
                    </Link>
                  </NavigationMenuItem>
                  
                  <NavigationMenuItem>
                    <Link to="#testimonials" className="px-4 py-2 text-zonekart-dark-gray hover:text-zonekart-blue transition-colors duration-300 font-medium rounded-lg hover:bg-zonekart-blue/5">
                      Reviews
                    </Link>
                  </NavigationMenuItem>
                  
                  <NavigationMenuItem>
                    <Link to="/contact" className="px-4 py-2 text-zonekart-dark-gray hover:text-zonekart-blue transition-colors duration-300 font-medium rounded-lg hover:bg-zonekart-blue/5">
                      Contact
                    </Link>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </nav>
            
            {/* Enhanced Call to action */}
            <div className="hidden lg:flex items-center space-x-4">
              <a href="tel:09966865599" className="flex items-center text-zonekart-blue hover:text-zonekart-coral transition-colors group">
                <div className="p-2 rounded-full bg-zonekart-blue/10 group-hover:bg-zonekart-coral/10 transition-colors mr-2">
                  <Phone className="h-4 w-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500">Call us now</span>
                  <span className="text-sm font-semibold">099668 65599</span>
                </div>
              </a>
              
              <Button className="bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <MapPin className="mr-2 h-4 w-4" /> 
                Plan Your Trip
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
              <Link to="/" className="block px-4 py-3 rounded-lg text-base font-medium text-zonekart-dark-gray hover:bg-zonekart-blue/10 hover:text-zonekart-blue transition-colors">
                Home
              </Link>
              
              <div className="space-y-1">
                <div className="px-4 py-2 text-sm font-semibold text-zonekart-blue">Destinations</div>
                {destinations.slice(0, 3).map((destination) => (
                  <Link 
                    key={destination.name}
                    to={`/country/${destination.name.toLowerCase()}`} 
                    className="block px-6 py-2 rounded-lg text-sm text-zonekart-dark-gray hover:bg-zonekart-blue/10 hover:text-zonekart-blue transition-colors"
                  >
                    {destination.name}
                  </Link>
                ))}
              </div>
              
              <Link to="#about" className="block px-4 py-3 rounded-lg text-base font-medium text-zonekart-dark-gray hover:bg-zonekart-blue/10 hover:text-zonekart-blue transition-colors">
                About
              </Link>
              <Link to="#testimonials" className="block px-4 py-3 rounded-lg text-base font-medium text-zonekart-dark-gray hover:bg-zonekart-blue/10 hover:text-zonekart-blue transition-colors">
                Reviews
              </Link>
              <Link to="/contact" className="block px-4 py-3 rounded-lg text-base font-medium text-zonekart-dark-gray hover:bg-zonekart-blue/10 hover:text-zonekart-blue transition-colors">
                Contact
              </Link>
              
              <div className="pt-4 border-t border-gray-100 space-y-3">
                <a href="tel:09966865599" className="flex items-center px-4 py-3 rounded-lg text-zonekart-blue hover:bg-zonekart-blue/10 transition-colors">
                  <Phone className="mr-3 h-5 w-5" />
                  <div>
                    <div className="text-sm font-semibold">099668 65599</div>
                    <div className="text-xs text-gray-500">Call us now</div>
                  </div>
                </a>
                
                <Button className="w-full bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral text-white shadow-lg">
                  <MapPin className="mr-2 h-4 w-4" /> Plan Your Trip
                </Button>
              </div>
            </div>
          </div>
        )}
        
        {/* Enhanced Search bar with simplified tabs and destination dropdown */}
        <div className="bg-gradient-to-r from-zonekart-light-blue/5 to-zonekart-teal/5 border-t border-gray-100">
          <div className="container mx-auto px-4 py-4">
            {/* Tab Navigation */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={cn(
                    "flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                    activeTab === tab.id
                      ? "bg-zonekart-blue text-white shadow-lg"
                      : "bg-white/60 text-zonekart-dark-gray hover:bg-zonekart-blue/10 hover:text-zonekart-blue"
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

            {/* Search and Filters - show for destinations tab */}
            {activeTab === 'destinations' && (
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
            )}
          </div>
        </div>
      </header>
      
      {/* Conditionally render sections based on active tab */}
      {activeTab === 'booking' && <MyBooking />}
      {activeTab === 'group' && <OrganizeGroup />}
    </>
  );
};

export default Navbar;
