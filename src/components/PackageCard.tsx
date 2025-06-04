
import React from 'react';
import { PackageType } from '@/data/packagesData';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Calendar, MapPin, Users, Star, Heart, ArrowRight } from 'lucide-react';
import { TourPackageFromDB } from '@/services/tourPackageService';

interface PackageCardProps {
  packageData: TourPackageFromDB;
}

const PackageCard: React.FC<PackageCardProps> = ({ packageData }) => {
  const {
    package_name,
    destination,
    price_in_inr,
    duration_nights,
    travel_dates,
    min_pax,
    image
  } = packageData;

  return (
    <Card className="group relative overflow-hidden rounded-2xl border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white h-full flex flex-col">
      {/* Image Section with Overlay Effects */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={image} 
          alt={destination}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Price Badge */}
        <div className="absolute top-4 right-4">
          <div className="bg-white/95 backdrop-blur-sm text-zonekart-dark-blue px-4 py-2 rounded-full shadow-lg font-bold text-lg">
            ₹{price_in_inr.toLocaleString('en-IN')}
          </div>
        </div>
        
        {/* Wishlist Button */}
        <button className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110">
          <Heart className="h-4 w-4 text-zonekart-coral" />
        </button>
        
        {/* Featured Badge */}
        <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="flex items-center bg-zonekart-coral/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
            <Star className="h-3 w-3 mr-1 fill-current" />
            Featured
          </div>
        </div>
      </div>
      
      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Title and Location */}
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-zonekart-blue transition-colors duration-300">
            {package_name}
          </h3>
          
          <div className="flex items-center text-gray-600 mb-3">
            <MapPin className="h-4 w-4 mr-2 text-zonekart-coral" />
            <span className="font-medium">{destination}</span>
          </div>
        </div>
        
        {/* Package Details */}
        <div className="space-y-3 mb-6 flex-grow">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center text-gray-600">
              <Calendar className="h-4 w-4 mr-2 text-zonekart-teal" />
              <span>{duration_nights}</span>
            </div>
            <div className="bg-zonekart-light-blue/20 text-zonekart-blue px-2 py-1 rounded-full text-xs font-medium">
              Best Deal
            </div>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-zonekart-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{travel_dates}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Users className="h-4 w-4 mr-2 text-zonekart-teal" />
            <span>Min {min_pax} travellers</span>
          </div>
          
          {/* Rating Section */}
          <div className="flex items-center pt-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
              ))}
            </div>
            <span className="ml-2 text-sm text-gray-600">4.8 (124 reviews)</span>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="space-y-3">
          <Button className="w-full bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl">
            <span>Book Now</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          
          <Button variant="outline" className="w-full border-2 border-zonekart-blue/20 text-zonekart-blue hover:bg-zonekart-blue hover:text-white font-medium py-3 rounded-xl transition-all duration-300">
            View Details
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default PackageCard;
