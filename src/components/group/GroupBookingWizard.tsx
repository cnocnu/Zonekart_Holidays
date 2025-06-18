
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, ArrowRight, MapPin, Calendar, Users, CheckCircle, AlertCircle } from "lucide-react";
import DestinationStep from './wizard/DestinationStep';
import DateStep from './wizard/DateStep';
import TripDetailsStep from './wizard/TripDetailsStep';
import GroupCompositionStep from './wizard/GroupCompositionStep';
import UserDetailsStep from './wizard/UserDetailsStep';
import ConfirmationStep from './wizard/ConfirmationStep';

interface GroupBookingWizardProps {
  onBack: () => void;
}

const GroupBookingWizard = ({ onBack }: GroupBookingWizardProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    destination: '',
    month: '',
    date: '',
    departureCity: '',
    duration: '',
    groupType: '',
    rooms: 1,
    adults: 2,
    children: 0,
    childrenAges: [] as number[],
    name: '',
    email: '',
    phone: '',
    agreeToTerms: false
  });

  const totalSteps = 6;

  const steps = [
    { id: 1, title: 'Destination', icon: MapPin },
    { id: 2, title: 'Travel Date', icon: Calendar },
    { id: 3, title: 'Trip Details', icon: Users },
    { id: 4, title: 'Group Size', icon: Users },
    { id: 5, title: 'Your Details', icon: Users },
    { id: 6, title: 'Confirmation', icon: CheckCircle }
  ];

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Validation logic for each step
  const canProceedToNextStep = () => {
    switch (currentStep) {
      case 1:
        return !!formData.destination;
      case 2:
        return !!formData.destination && !!formData.month && !!formData.date;
      case 3:
        return !!formData.departureCity && !!formData.duration && !!formData.groupType;
      case 4:
        return true; // Group composition is optional or has defaults
      case 5:
        return !!formData.name && !!formData.email && !!formData.phone && formData.agreeToTerms;
      default:
        return true;
    }
  };

  const getValidationMessage = () => {
    switch (currentStep) {
      case 1:
        if (!formData.destination) {
          return "Oops! You need to pick a destination before moving to the next step.";
        }
        break;
      case 2:
        if (!formData.destination) {
          return "Please select a destination to continue planning your group trip.";
        }
        if (!formData.month) {
          return "Please select your travel month to continue.";
        }
        if (!formData.date) {
          return "Please select your travel dates to continue.";
        }
        break;
      case 3:
        if (!formData.departureCity || !formData.duration || !formData.groupType) {
          return "Let's make sure we have all the details—please finish this step first.";
        }
        break;
      case 5:
        if (!formData.name || !formData.email || !formData.phone || !formData.agreeToTerms) {
          return "You're just a step away! Complete this section to unlock the next.";
        }
        break;
    }
    return null;
  };

  const nextStep = () => {
    if (currentStep < totalSteps && canProceedToNextStep()) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <DestinationStep formData={formData} updateFormData={updateFormData} />;
      case 2:
        return <DateStep formData={formData} updateFormData={updateFormData} />;
      case 3:
        return <TripDetailsStep formData={formData} updateFormData={updateFormData} />;
      case 4:
        return <GroupCompositionStep formData={formData} updateFormData={updateFormData} />;
      case 5:
        return <UserDetailsStep formData={formData} updateFormData={updateFormData} />;
      case 6:
        return <ConfirmationStep formData={formData} onBack={onBack} />;
      default:
        return <div>Invalid step</div>;
    }
  };

  const validationMessage = getValidationMessage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-zonekart-light-blue/10 to-zonekart-teal/5 py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="outline"
            onClick={onBack}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Group Planning
          </Button>
          
          <h1 className="text-3xl font-bold text-center mb-6">
            Plan Your Group Trip
          </h1>
          
          {/* Progress Indicator */}
          <div className="flex items-center justify-center mb-8">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= step.id 
                    ? 'bg-zonekart-blue border-zonekart-blue text-white' 
                    : 'border-gray-300 text-gray-500'
                }`}>
                  {currentStep > step.id ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <step.icon className="h-5 w-5" />
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-12 h-0.5 mx-2 ${
                    currentStep > step.id ? 'bg-zonekart-blue' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <p className="text-gray-600">
              Step {currentStep} of {totalSteps}: {steps[currentStep - 1]?.title}
            </p>
          </div>
        </div>

        {/* Step Content */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardContent className="p-8">
            {renderStepContent()}
          </CardContent>
        </Card>

        {/* Validation Message */}
        {validationMessage && (
          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-center text-amber-700">
              <AlertCircle className="h-5 w-5 mr-2" />
              <span className="font-medium">{validationMessage}</span>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        {currentStep < totalSteps && (
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
              className="px-6"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>
            
            <Button
              onClick={nextStep}
              disabled={!canProceedToNextStep()}
              className={`px-6 ${
                canProceedToNextStep() 
                  ? 'bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral text-white' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default GroupBookingWizard;
