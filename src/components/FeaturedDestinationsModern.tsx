
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const featuredDestinations = [
  {
    id: 1,
    name: "Bali, Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    price: "₹45,000",
    duration: "5 Days",
    rating: 4.8,
    reviews: 1200,
    description: "Tropical paradise with stunning beaches and rich culture",
    highlights: ["Beaches", "Temples", "Rice Terraces"]
  },
  {
    id: 2,
    name: "Dubai, UAE",
    image: "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=800&q=80",
    price: "₹65,000",
    duration: "4 Days",
    rating: 4.9,
    reviews: 800,
    description: "Luxury shopping, modern architecture, and desert adventures",
    highlights: ["Shopping", "Luxury", "Desert Safari"]
  },
  {
    id: 3,
    name: "Vietnam",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80",
    price: "₹35,000",
    duration: "6 Days",
    rating: 4.7,
    reviews: 950,
    description: "Ancient culture, stunning landscapes, and delicious cuisine",
    highlights: ["Culture", "Food", "Landscapes"]
  },
  {
    id: 4,
    name: "Singapore",
    image: "https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=800&q=80",
    price: "₹55,000",
    duration: "4 Days",
    rating: 4.8,
    reviews: 600,
    description: "Modern city-state with incredible food and attractions",
    highlights: ["City Life", "Food", "Gardens"]
  }
];

const FeaturedDestinationsModern = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Destinations
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our most popular travel destinations with carefully curated experiences
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {featuredDestinations.map((destination) => (
            <Card key={destination.id} className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-sm font-bold text-zonekart-coral">{destination.price}</span>
                </div>
                <div className="absolute top-4 left-4 bg-black/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-xs font-medium text-white">{destination.duration}</span>
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-lg text-gray-900 group-hover:text-zonekart-blue transition-colors">
                    {destination.name}
                  </h3>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium text-gray-700">{destination.rating}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {destination.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {destination.highlights.map((highlight, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-zonekart-blue/10 text-zonekart-blue text-xs rounded-full"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{destination.reviews} reviews</span>
                  <Link to={`/country/${destination.name.toLowerCase().split(',')[0]}`}>
                    <Button 
                      size="sm" 
                      className="bg-zonekart-coral hover:bg-zonekart-sunset text-white group-hover:bg-zonekart-blue transition-colors"
                    >
                      Explore
                      <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Button 
            size="lg" 
            className="bg-zonekart-blue hover:bg-zonekart-blue/90 text-white px-8 py-3 text-lg"
          >
            <MapPin className="h-5 w-5 mr-2" />
            View All Destinations
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestinationsModern;
