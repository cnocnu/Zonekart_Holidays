
import React from 'react';
import { PackageType } from '@/data/packagesData';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Calendar, MapPin, Users } from 'lucide-react';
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
    <Card className="package-card group h-full flex flex-col">
      <div className="package-card-image">
        <img 
          src={image} 
          alt={destination}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <span className="package-price">
          ₹{price_in_inr.toLocaleString('en-IN')}
        </span>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold mb-1">{package_name}</h3>
        
        <div className="flex items-center text-sm text-gray-600 mb-3">
          <MapPin className="h-4 w-4 mr-1 text-zonekart-blue" />
          <span>{destination}</span>
        </div>
        
        <div className="space-y-2 mb-4 flex-grow">
          <div className="flex items-center text-sm">
            <Calendar className="h-4 w-4 mr-2 text-zonekart-teal" />
            <span>{duration_nights}</span>
          </div>
          
          <div className="flex items-center text-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-zonekart-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{travel_dates}</span>
          </div>
          
          <div className="flex items-center text-sm">
            <Users className="h-4 w-4 mr-2 text-zonekart-teal" />
            <span>Min {min_pax} travellers</span>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Button variant="outline" className="flex-1 border-zonekart-blue text-zonekart-blue hover:text-zonekart-blue hover:bg-zonekart-blue/10">
            Details
          </Button>
          <Button className="flex-1 bg-zonekart-blue hover:bg-zonekart-dark-blue">
            Book Now
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default PackageCard;
