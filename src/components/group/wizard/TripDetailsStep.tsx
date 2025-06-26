
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Clock, Users, MapPin } from "lucide-react";
import CityAutocomplete from '../../CityAutocomplete';

interface TripDetailsStepProps {
  formData: any;
  updateFormData: (field: string, value: any) => void;
}

const TripDetailsStep = ({ formData, updateFormData }: TripDetailsStepProps) => {
  const popularCities = [
    'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad'
  ];

  const durations = [
    { value: '3n4d', label: '3 Nights 4 Days', popular: true },
    { value: '4n5d', label: '4 Nights 5 Days', popular: true },
    { value: '5n6d', label: '5 Nights 6 Days', popular: false },
    { value: '6n7d', label: '6 Nights 7 Days', popular: false },
    { value: '7n8d', label: '7 Nights 8 Days', popular: false }
  ];

  const groupTypes = [
    { value: 'solo', label: 'Solo Traveler', icon: '👤' },
    { value: 'couple', label: 'Couple', icon: '💑' },
    { value: 'family', label: 'Family with Kids', icon: '👨‍👩‍👧‍👦' },
    { value: 'friends', label: 'Friends Group', icon: '👥' }
  ];

  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-4">Tell us about your trip</h2>
        <p className="text-gray-600">Help us customize the perfect experience for your group</p>
      </div>

      <div className="space-y-8">
        {/* Departure City with Autocomplete and Popular Cities */}
        <div>
          <Label className="text-lg font-semibold mb-4 block flex items-center">
            <MapPin className="h-5 w-5 mr-2 text-zonekart-blue" />
            Where are you traveling from?
          </Label>
          
          {/* Popular Cities Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            {popularCities.map((city) => (
              <Card
                key={city}
                className={`cursor-pointer transition-all duration-300 hover:shadow-md ${
                  formData.departureCity === city
                    ? 'ring-2 ring-zonekart-blue border-zonekart-blue bg-zonekart-blue/5'
                    : 'border-gray-200 hover:border-zonekart-blue/50'
                }`}
                onClick={() => updateFormData('departureCity', city)}
              >
                <CardContent className="p-3 text-center">
                  <span className="font-medium text-sm">{city}</span>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Autocomplete Search */}
          <div className="mt-4">
            <CityAutocomplete
              value={formData.departureCity}
              onChange={(value) => updateFormData('departureCity', value)}
              placeholder="Or search for other Indian cities..."
              label=""
            />
          </div>
        </div>

        {/* Trip Duration */}
        <div>
          <Label className="text-lg font-semibold mb-4 block flex items-center">
            <Clock className="h-5 w-5 mr-2 text-zonekart-blue" />
            How long would you like to travel?
          </Label>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {durations.map((duration) => (
              <Card
                key={duration.value}
                className={`cursor-pointer transition-all duration-300 hover:shadow-md ${
                  formData.duration === duration.value
                    ? 'ring-2 ring-zonekart-blue border-zonekart-blue bg-zonekart-blue/5'
                    : 'border-gray-200 hover:border-zonekart-blue/50'
                }`}
                onClick={() => updateFormData('duration', duration.value)}
              >
                <CardContent className="p-4 text-center">
                  {duration.popular && (
                    <div className="text-xs bg-zonekart-coral text-white px-2 py-1 rounded-full mb-2 inline-block">
                      Popular
                    </div>
                  )}
                  <div className="font-medium">{duration.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Group Type */}
        <div>
          <Label className="text-lg font-semibold mb-4 block flex items-center">
            <Users className="h-5 w-5 mr-2 text-zonekart-blue" />
            What type of group are you?
          </Label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {groupTypes.map((type) => (
              <Card
                key={type.value}
                className={`cursor-pointer transition-all duration-300 hover:shadow-md ${
                  formData.groupType === type.value
                    ? 'ring-2 ring-zonekart-blue border-zonekart-blue bg-zonekart-blue/5'
                    : 'border-gray-200 hover:border-zonekart-blue/50'
                }`}
                onClick={() => updateFormData('groupType', type.value)}
              >
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-2">{type.icon}</div>
                  <div className="font-medium text-sm">{type.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {formData.departureCity && formData.duration && formData.groupType && (
        <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="text-blue-700">
            <h4 className="font-medium mb-2">Trip Summary:</h4>
            <p>From {formData.departureCity} to {formData.destination}</p>
            <p>Duration: {durations.find(d => d.value === formData.duration)?.label}</p>
            <p>Group Type: {groupTypes.find(g => g.value === formData.groupType)?.label}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TripDetailsStep;
