
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Bot } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-zonekart-blue">ZoneKart Adventures</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/') 
                  ? 'text-zonekart-blue bg-blue-50' 
                  : 'text-gray-700 hover:text-zonekart-blue hover:bg-gray-50'
              }`}
            >
              Home
            </Link>
            <Link
              to="/packages"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/packages') 
                  ? 'text-zonekart-blue bg-blue-50' 
                  : 'text-gray-700 hover:text-zonekart-blue hover:bg-gray-50'
              }`}
            >
              Packages
            </Link>
            <Link
              to="/ai-travel"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                isActive('/ai-travel') 
                  ? 'text-zonekart-blue bg-blue-50' 
                  : 'text-gray-700 hover:text-zonekart-blue hover:bg-gray-50'
              }`}
            >
              <Bot className="h-4 w-4" />
              AI Travel
            </Link>
            <Link
              to="/contact"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/contact') 
                  ? 'text-zonekart-blue bg-blue-50' 
                  : 'text-gray-700 hover:text-zonekart-blue hover:bg-gray-50'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-zonekart-blue"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
            <Link
              to="/"
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                isActive('/') 
                  ? 'text-zonekart-blue bg-blue-50' 
                  : 'text-gray-700 hover:text-zonekart-blue hover:bg-gray-50'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/packages"
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                isActive('/packages') 
                  ? 'text-zonekart-blue bg-blue-50' 
                  : 'text-gray-700 hover:text-zonekart-blue hover:bg-gray-50'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Packages
            </Link>
            <Link
              to="/ai-travel"
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors flex items-center gap-2 ${
                isActive('/ai-travel') 
                  ? 'text-zonekart-blue bg-blue-50' 
                  : 'text-gray-700 hover:text-zonekart-blue hover:bg-gray-50'
              }`}
              onClick={() => setIsOpen(false)}
            >
              <Bot className="h-4 w-4" />
              AI Travel
            </Link>
            <Link
              to="/contact"
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                isActive('/contact') 
                  ? 'text-zonekart-blue bg-blue-50' 
                  : 'text-gray-700 hover:text-zonekart-blue hover:bg-gray-50'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
