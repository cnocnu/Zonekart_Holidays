
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Search, Phone, LogIn } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#" className="flex items-center">
              <img 
                src="/lovable-uploads/243208b5-9e0c-4eed-b874-d03fed7696f2.png" 
                alt="Zonekart Holidays Logo" 
                className="h-10 w-10 mr-2"
              />
              <span className="text-2xl font-bold text-zonekart-blue">Zone<span className="text-zonekart-orange">kart</span></span>
              <span className="ml-2 text-sm text-zonekart-dark-gray font-medium">Holidays</span>
            </a>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-zonekart-dark-gray hover:text-zonekart-blue transition-colors duration-300 font-medium">Home</a>
            <a href="#about" className="text-zonekart-dark-gray hover:text-zonekart-blue transition-colors duration-300 font-medium">About</a>
            <a href="#packages" className="text-zonekart-dark-gray hover:text-zonekart-blue transition-colors duration-300 font-medium">Packages</a>
            <a href="#testimonials" className="text-zonekart-dark-gray hover:text-zonekart-blue transition-colors duration-300 font-medium">Testimonials</a>
            <a href="#contact" className="text-zonekart-dark-gray hover:text-zonekart-blue transition-colors duration-300 font-medium">Contact</a>
          </nav>
          
          {/* Call to action */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:09966865599" className="flex items-center text-zonekart-blue hover:text-zonekart-orange transition-colors">
              <Phone className="mr-1 h-4 w-4" />
              <span>099668 65599</span>
            </a>
            <Button className="bg-zonekart-orange hover:bg-zonekart-orange/90 text-white">
              <MapPin className="mr-2 h-4 w-4" /> Plan Your Trip
            </Button>
            <Link to="/admin/login">
              <Button variant="outline" className="border-zonekart-blue text-zonekart-blue hover:bg-zonekart-blue/10">
                <LogIn className="mr-2 h-4 w-4" /> Admin Login
              </Button>
            </Link>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <Link to="/admin/login" className="mr-4">
              <Button variant="outline" size="sm" className="border-zonekart-blue text-zonekart-blue hover:bg-zonekart-blue/10">
                <LogIn className="mr-1 h-3 w-3" /> Admin
              </Button>
            </Link>
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-zonekart-dark-gray hover:text-zonekart-blue hover:bg-gray-100 focus:outline-none"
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
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white">
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-zonekart-dark-gray hover:bg-gray-100">Home</a>
            <a href="#about" className="block px-3 py-2 rounded-md text-base font-medium text-zonekart-dark-gray hover:bg-gray-100">About</a>
            <a href="#packages" className="block px-3 py-2 rounded-md text-base font-medium text-zonekart-dark-gray hover:bg-gray-100">Packages</a>
            <a href="#testimonials" className="block px-3 py-2 rounded-md text-base font-medium text-zonekart-dark-gray hover:bg-gray-100">Testimonials</a>
            <a href="#contact" className="block px-3 py-2 rounded-md text-base font-medium text-zonekart-dark-gray hover:bg-gray-100">Contact</a>
            <a href="tel:09966865599" className="flex items-center px-3 py-2 rounded-md text-base font-medium text-zonekart-blue">
              <Phone className="mr-2 h-4 w-4" />
              <span>099668 65599</span>
            </a>
            <Button className="w-full mt-3 bg-zonekart-orange hover:bg-zonekart-orange/90 text-white">
              <MapPin className="mr-2 h-4 w-4" /> Plan Your Trip
            </Button>
          </div>
        </div>
      )}
      
      {/* Search bar */}
      <div className="bg-zonekart-light-blue/10 py-3 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-2 flex-grow">
              <div className="relative rounded-md shadow-sm flex-grow max-w-md">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="form-input block w-full pl-10 sm:text-sm border-gray-200 rounded-md focus:ring-zonekart-blue focus:border-zonekart-blue"
                  placeholder="Search destinations, packages..."
                />
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center space-x-2 text-sm">
                <MapPin className="h-4 w-4 text-zonekart-blue" />
                <select className="form-select border-0 bg-transparent focus:ring-0 py-0 pl-0 pr-7 text-sm focus:border-transparent">
                  <option>All Destinations</option>
                  <option>Bali</option>
                  <option>Singapore</option>
                  <option>Thailand</option>
                  <option>Vietnam</option>
                  <option>Armenia</option>
                </select>
              </div>
              
              <div className="flex items-center space-x-2 text-sm">
                <Calendar className="h-4 w-4 text-zonekart-blue" />
                <select className="form-select border-0 bg-transparent focus:ring-0 py-0 pl-0 pr-7 text-sm focus:border-transparent">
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
    </header>
  );
};

export default Navbar;
