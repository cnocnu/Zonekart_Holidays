
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Star, AlertCircle, CheckCircle } from "lucide-react";

interface DestinationStepProps {
  formData: any;
  updateFormData: (field: string, value: any) => void;
}

const DestinationStep = ({ formData, updateFormData }: DestinationStepProps) => {
  const destinations = [
    { name: "Bali", image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800&h=600&fit=crop", rating: 4.8, price: "₹35,000", popular: true },
    { name: "Singapore", image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&h=600&fit=crop", rating: 4.9, price: "₹42,000", popular: true },
    { name: "Thailand", image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&h=600&fit=crop", rating: 4.7, price: "₹28,000", popular: false },
    { name: "Vietnam", image: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800&h=600&fit=crop", rating: 4.6, price: "₹32,000", popular: false },
    { name: "Armenia", image: "https://images.unsplash.com/photo-1574439513293-c5d0ba6b4a25?w=800&h=600&fit=crop", rating: 4.5, price: "₹38,000", popular: false },
    { name: "Dubai", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop", rating: 4.8, price: "₹45,000", popular: true }
  ];

  return (
    <div>
      {/* Progress Indicator */}
      <div className="text-center mb-6">
        <div className="text-sm text-gray-500 mb-2">Step 1 of 6</div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-zonekart-blue h-2 rounded-full" style={{ width: '16.67%' }}></div>
        </div>
      </div>

      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-4">Where would you like to go?</h2>
        <p className="text-gray-600">Choose your dream destination for the perfect group getaway</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {destinations.map((destination) => (
          <Card 
            key={destination.name}
            className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
              formData.destination === destination.name 
                ? 'ring-2 ring-zonekart-blue border-zonekart-blue' 
                : 'border-gray-200 hover:border-zonekart-blue/50'
            }`}
            onClick={() => updateFormData('destination', destination.name)}
          >
            <div className="relative">
              <img
                src={destination.image}
                alt={destination.name}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              {destination.popular && (
                <div className="absolute top-3 left-3 bg-zonekart-coral text-white px-2 py-1 rounded-full text-xs font-medium">
                  Popular
                </div>
              )}
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-sm font-bold">
                {destination.price}
              </div>
              {formData.destination === destination.name && (
                <div className="absolute inset-0 bg-zonekart-blue/10 rounded-t-lg flex items-center justify-center">
                  <CheckCircle className="h-8 w-8 text-zonekart-blue bg-white rounded-full" />
                </div>
              )}
            </div>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold">{destination.name}</h3>
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                  <span className="text-sm text-gray-600">{destination.rating}</span>
                </div>
              </div>
              <div className="flex items-center text-gray-600 text-sm">
                <MapPin className="h-4 w-4 mr-1" />
                <span>Starting from {destination.price} per person</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {formData.destination ? (
        <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center text-green-700">
            <CheckCircle className="h-5 w-5 mr-2" />
            <span className="font-medium">
              Great choice! {formData.destination} is perfect for group travel.
            </span>
          </div>
          <p className="text-green-600 text-sm mt-1">
            Ready to choose your travel dates! 🎉
          </p>
        </div>
      ) : (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center text-blue-700">
            <AlertCircle className="h-5 w-5 mr-2" />
            <span className="font-medium">
              Where is your group headed? Choose a destination to unlock the next step! 🗺️
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DestinationStep;
