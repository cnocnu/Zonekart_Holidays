
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star, ArrowRight, Plane } from 'lucide-react';
import { CountryDestination } from '@/services/destinationsService';
import { Link } from 'react-router-dom';

interface CountryCardProps {
  country: CountryDestination;
}

const CountryCard = ({ country }: CountryCardProps) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Card className="group overflow-hidden rounded-2xl shadow-lg transition-all duration-500 hover:shadow-2xl border-0 h-full flex flex-col transform hover:-translate-y-2 hover:scale-[1.02] bg-white">
      {/* Image Section */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={country.image_path} 
          alt={country.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Price Badge */}
        <div className="absolute top-4 right-4 z-10">
          <div className="bg-white/95 backdrop-blur-sm text-zonekart-dark-blue px-4 py-2 rounded-full shadow-lg font-bold text-lg border border-white/20">
            {formatPrice(country.price)}
          </div>
        </div>
        
        {/* Featured Badge */}
        <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <Badge className="bg-zonekart-coral text-white border-0 shadow-lg">
            <Star className="h-3 w-3 mr-1 fill-current" />
            Popular
          </Badge>
        </div>
      </div>
      
      {/* Content */}
      <CardContent className="p-6 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-2xl font-bold text-gray-900 group-hover:text-zonekart-coral transition-colors duration-300">
            {country.name}
          </h3>
          <div className="flex items-center text-gray-600">
            <MapPin className="h-4 w-4 mr-1 text-zonekart-coral" />
          </div>
        </div>
        
        <p className="text-gray-600 mb-4 line-clamp-3 flex-grow">
          {country.description}
        </p>
        
        {/* Inclusions */}
        <div className="mb-6">
          <h4 className="font-semibold text-gray-800 mb-2">What's Included:</h4>
          <div className="flex flex-wrap gap-1">
            {country.inclusions.slice(0, 3).map((inclusion, index) => (
              <Badge 
                key={index} 
                variant="outline" 
                className="text-xs bg-zonekart-teal/10 text-zonekart-teal border-zonekart-teal/20"
              >
                {inclusion}
              </Badge>
            ))}
            {country.inclusions.length > 3 && (
              <Badge variant="outline" className="text-xs text-gray-500">
                +{country.inclusions.length - 3} more
              </Badge>
            )}
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="space-y-3 mt-auto">
          <Link to={`/country/${encodeURIComponent(country.name)}`}>
            <Button className="w-full bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl">
              <Plane className="mr-2 h-4 w-4" />
              Explore {country.name}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          
          <Link to="/contact">
            <Button variant="outline" className="w-full border-2 border-zonekart-blue/30 text-zonekart-blue hover:bg-zonekart-blue hover:text-white font-medium py-3 rounded-xl transition-all duration-300">
              Get Custom Quote
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default CountryCard;
