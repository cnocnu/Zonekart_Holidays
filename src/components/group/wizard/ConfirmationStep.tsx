
import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, MapPin, Calendar, Users, Clock, Mail, Phone, ArrowRight } from "lucide-react";

interface ConfirmationStepProps {
  formData: any;
  onBack: () => void;
}

const ConfirmationStep = ({ formData, onBack }: ConfirmationStepProps) => {
  const handleSubmit = () => {
    // Here you would typically submit the form data to your backend
    console.log('Group booking request submitted:', formData);
    
    // For now, we'll show an alert and go back to the main page
    alert('Thank you! Your group booking request has been submitted. Our team will contact you within 24 hours.');
    onBack();
  };

  return (
    <div>
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold mb-4 text-green-600">Almost There!</h2>
        <p className="text-gray-600 text-lg">Review your group trip details and submit your request</p>
      </div>

      <div className="space-y-6 max-w-3xl mx-auto">
        {/* Trip Summary */}
        <Card className="border-green-200 bg-green-50/50">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4 text-green-700">Trip Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center">
                <MapPin className="h-5 w-5 text-green-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Destination</p>
                  <p className="font-semibold">{formData.destination}</p>
                </div>
              </div>
              <div className="flex items-center">
                <Calendar className="h-5 w-5 text-green-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Travel Date</p>
                  <p className="font-semibold">{formData.month} ({formData.date})</p>
                </div>
              </div>
              <div className="flex items-center">
                <MapPin className="h-5 w-5 text-green-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">From</p>
                  <p className="font-semibold">{formData.departureCity}</p>
                </div>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-green-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Duration</p>
                  <p className="font-semibold">{formData.duration}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Group Details */}
        <Card className="border-blue-200 bg-blue-50/50">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4 text-blue-700">Group Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center">
                <Users className="h-5 w-5 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Rooms</p>
                  <p className="font-semibold">{formData.rooms} Room(s)</p>
                </div>
              </div>
              <div className="flex items-center">
                <Users className="h-5 w-5 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Adults</p>
                  <p className="font-semibold">{formData.adults} Adult(s)</p>
                </div>
              </div>
              <div className="flex items-center">
                <Users className="h-5 w-5 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Children</p>
                  <p className="font-semibold">
                    {formData.children || 0} Child(ren)
                    {formData.children > 0 && formData.childrenAges?.length > 0 && (
                      <span className="text-xs text-gray-500 block">
                        Ages: {formData.childrenAges.join(', ')}
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-4 p-3 bg-blue-100 rounded-lg">
              <p className="text-blue-800 font-medium text-center">
                Total Travelers: {(formData.adults || 2) + (formData.children || 0)} people
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Contact Details */}
        <Card className="border-purple-200 bg-purple-50/50">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4 text-purple-700">Contact Details</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <Users className="h-5 w-5 text-purple-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Name</p>
                  <p className="font-semibold">{formData.name}</p>
                </div>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-purple-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-semibold">{formData.email}</p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-purple-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-semibold">+91 {formData.phone}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="border-gray-200">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4">What happens next?</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <div className="w-6 h-6 bg-zonekart-blue text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">1</div>
                <div>
                  <p className="font-medium">Instant Confirmation</p>
                  <p className="text-sm text-gray-600">You'll receive a confirmation email immediately</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-zonekart-blue text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">2</div>
                <div>
                  <p className="font-medium">Expert Consultation</p>
                  <p className="text-sm text-gray-600">Our travel expert will call you within 2 hours</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-zonekart-blue text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">3</div>
                <div>
                  <p className="font-medium">Customized Itinerary</p>
                  <p className="text-sm text-gray-600">Receive your personalized group itinerary within 24 hours</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="text-center pt-6">
          <Button
            onClick={handleSubmit}
            className="bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral text-white text-lg px-12 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Submit Group Request
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <p className="text-sm text-gray-500 mt-3">
            No payment required now • Free consultation • 24/7 support
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationStep;
