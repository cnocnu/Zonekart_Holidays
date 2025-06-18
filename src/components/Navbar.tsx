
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

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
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
  
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center group">
              <div className="relative">
                <img 
                  src="/lovable-uploads/243208b5-9e0c-4eed-b874-d03fed7696f2.png" 
                  alt="Zonekart Holidays Logo" 
                  className="h-12 w-12 mr-3 transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold bg-gradient-to-r from-zonekart-blue to-zonekart-teal bg-clip-text text-transparent">
                  Zone<span className="bg-gradient-to-r from-zonekart-coral to-zonekart-sunset bg-clip-text text-transparent">kart</span>
                </span>
                <span className="text-xs text-zonekart-dark-gray font-medium -mt-1">Holidays</span>
              </div>
            </Link>
          </div>
          
          {/* Desktop Navigation - Clean & Minimal */}
          <nav className="hidden lg:flex items-center space-x-8">
            <NavigationMenu>
              <NavigationMenuList className="space-x-6">
                <NavigationMenuItem>
                  <Link to="/" className="text-gray-700 hover:text-zonekart-blue transition-colors duration-300 font-medium">
                    Home
                  </Link>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-gray-700 hover:text-zonekart-blue transition-colors duration-300 font-medium bg-transparent hover:bg-transparent">
                    Destinations
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-3 p-6 w-[500px] grid-cols-1">
                      <div className="mb-4">
                        <h3 className="text-lg font-semibold text-zonekart-dark-gray mb-2">Popular Destinations</h3>
                        <p className="text-sm text-gray-600">Discover amazing places around the world</p>
                      </div>
                      {destinations.map((destination) => (
                        <NavigationMenuLink key={destination.name} asChild>
                          <Link
                            to={`/country/${destination.name.toLowerCase()}`}
                            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                          >
                            <div className="w-12 h-12 rounded-lg overflow-hidden">
                              <img 
                                src={destination.image} 
                                alt={destination.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                              />
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-gray-900">{destination.name}</div>
                              <div className="text-sm text-gray-500">{destination.packages} packages available</div>
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-gray-700 hover:text-zonekart-blue transition-colors duration-300 font-medium bg-transparent hover:bg-transparent">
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
                            className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                          >
                            <service.icon className="h-5 w-5 text-zonekart-coral mt-1" />
                            <div>
                              <div className="font-medium text-gray-900">{service.name}</div>
                              <p className="text-sm text-gray-600">{service.description}</p>
                            </div>
                          </a>
                        </NavigationMenuLink>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <Link to="#about" className="text-gray-700 hover:text-zonekart-blue transition-colors duration-300 font-medium">
                    About
                  </Link>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <Link to="#testimonials" className="text-gray-700 hover:text-zonekart-blue transition-colors duration-300 font-medium">
                    Reviews
                  </Link>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <Link to="/contact" className="text-gray-700 hover:text-zonekart-blue transition-colors duration-300 font-medium">
                    Contact
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </nav>
          
          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <a href="tel:09966865599" className="flex items-center text-zonekart-blue hover:text-zonekart-coral transition-colors">
              <Phone className="h-4 w-4 mr-2" />
              <span className="text-sm font-medium">099668 65599</span>
            </a>
            
            <Button className="bg-zonekart-blue hover:bg-zonekart-blue/90 text-white">
              <Calendar className="mr-2 h-4 w-4" /> 
              My Booking
            </Button>
            
            <Button className="bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral text-white">
              <MapPin className="mr-2 h-4 w-4" /> 
              Plan Trip
            </Button>
            
            <Link to="/admin/login">
              <Button variant="ghost" className="text-gray-600 hover:text-zonekart-blue">
                <LogIn className="mr-2 h-4 w-4" /> 
                Admin
              </Button>
            </Link>
          </div>
          
          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              type="button"
              className="p-2 rounded-lg text-gray-600 hover:text-zonekart-blue hover:bg-gray-100 transition-colors"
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
      
      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-6 space-y-4">
            <Link to="/" className="block py-2 text-gray-700 hover:text-zonekart-blue font-medium">
              Home
            </Link>
            
            <div className="space-y-2">
              <div className="py-2 text-sm font-semibold text-zonekart-blue">Destinations</div>
              {destinations.slice(0, 3).map((destination) => (
                <Link 
                  key={destination.name}
                  to={`/country/${destination.name.toLowerCase()}`} 
                  className="block py-2 pl-4 text-gray-600 hover:text-zonekart-blue"
                >
                  {destination.name}
                </Link>
              ))}
            </div>
            
            <Link to="#about" className="block py-2 text-gray-700 hover:text-zonekart-blue font-medium">
              About
            </Link>
            <Link to="#testimonials" className="block py-2 text-gray-700 hover:text-zonekart-blue font-medium">
              Reviews
            </Link>
            <Link to="/contact" className="block py-2 text-gray-700 hover:text-zonekart-blue font-medium">
              Contact
            </Link>
            
            <div className="pt-4 border-t border-gray-100 space-y-3">
              <Button className="w-full bg-zonekart-blue hover:bg-zonekart-blue/90 text-white">
                <Calendar className="mr-2 h-4 w-4" /> My Booking
              </Button>
              <Button className="w-full bg-gradient-to-r from-zonekart-coral to-zonekart-sunset text-white">
                <MapPin className="mr-2 h-4 w-4" /> Plan Trip
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
