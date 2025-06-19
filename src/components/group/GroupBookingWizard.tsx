import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import TripDetailsStep from './wizard/TripDetailsStep';
import GroupCompositionStep from './wizard/GroupCompositionStep';
import DateStep from './wizard/DateStep';
import UserDetailsStep from './wizard/UserDetailsStep';
import ConfirmationStep from './wizard/ConfirmationStep';
import DestinationStep from './wizard/DestinationStep';
import { groupBookingService } from '@/services/groupBookingService';

interface GroupBookingWizardProps {
  onBack: () => void;
}

const GroupBookingWizard = ({ onBack }: GroupBookingWizardProps) => {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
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
    fullName: '',
    email: '',
    phone: ''
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateValidationErrors = (errors: string[]) => {
    setValidationErrors(errors);
  };

  const handleSubmit = async () => {
    console.log('Starting submission process...');
    setIsSubmitting(true);
    
    try {
      // Validate required fields before submission
      const requiredFields = ['destination', 'fullName', 'email'];
      const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData]);
      
      if (missingFields.length > 0) {
        console.error('Missing required fields:', missingFields);
        throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
      }

      // Prepare booking data with proper type conversion
      const bookingData = {
        destination: formData.destination.trim(),
        preferred_month: formData.month || null,
        travel_date: formData.date ? formData.date : null, // Keep as string for date field
        city_of_origin: formData.departureCity || null,
        travel_duration: formData.duration || null,
        group_type: formData.groupType || null,
        num_people: Number(formData.adults) + Number(formData.children),
        num_rooms: Number(formData.rooms),
        num_adults: Number(formData.adults),
        num_children: Number(formData.children),
        full_name: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone ? formData.phone.trim() : null
      };

      console.log('Submitting booking data:', bookingData);
      console.log('Data types check:', {
        destination: typeof bookingData.destination,
        travel_date: typeof bookingData.travel_date,
        num_people: typeof bookingData.num_people,
        full_name: typeof bookingData.full_name,
        email: typeof bookingData.email
      });

      const result = await groupBookingService.createGroupBooking(bookingData);
      console.log('Booking submitted successfully:', result);
      
      toast({
        title: "🎉 Booking Request Submitted Successfully!",
        description: "We've received your group booking request. Our travel expert will contact you within 2 hours to discuss your customized itinerary.",
      });

      // Reset form and go back to main page after showing success message
      setTimeout(() => {
        onBack();
      }, 3000);

    } catch (error) {
      console.error('Detailed error submitting booking:', error);
      console.error('Error type:', typeof error);
      console.error('Error object:', JSON.stringify(error, null, 2));
      
      // More detailed error messaging
      let errorMessage = "There was an error submitting your booking request. Please try again.";
      
      if (error && typeof error === 'object') {
        const errorObj = error as any;
        console.log('Error details:', {
          message: errorObj.message,
          code: errorObj.code,
          details: errorObj.details,
          hint: errorObj.hint
        });
        
        if (errorObj.code === '23505') {
          errorMessage = "A booking with these details already exists. Please modify your request.";
        } else if (errorObj.code === '42501') {
          errorMessage = "Permission denied. Please try again or contact support.";
        } else if (errorObj.message?.includes('network')) {
          errorMessage = "Network error. Please check your internet connection and try again.";
        } else if (errorObj.message?.includes('validation')) {
          errorMessage = "Please check all required fields are filled correctly.";
        } else if (errorObj.message) {
          errorMessage = `Error: ${errorObj.message}`;
        }
      }
      
      toast({
        title: "❌ Submission Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    { 
      title: 'Select Destination', 
      component: <DestinationStep formData={formData} updateFormData={updateFormData} />,
      key: 'destination'
    },
    { 
      title: 'Select Travel Month & Date', 
      component: <DateStep formData={formData} updateFormData={updateFormData} />,
      key: 'travel-dates'
    },
    { 
      title: 'Trip Details', 
      component: <TripDetailsStep formData={formData} updateFormData={updateFormData} />,
      key: 'trip-details'
    },
    { 
      title: 'Group Size', 
      component: <GroupCompositionStep formData={formData} updateFormData={updateFormData} updateValidationErrors={updateValidationErrors} />,
      key: 'group-composition'
    },
    { 
      title: 'Contact Details', 
      component: <UserDetailsStep formData={formData} updateFormData={updateFormData} />,
      key: 'contact'
    },
    { 
      title: 'Confirmation', 
      component: <ConfirmationStep formData={formData} onSubmit={handleSubmit} isSubmitting={isSubmitting} />,
      key: 'confirmation'
    }
  ];

  const totalSteps = steps.length;
  const progress = (currentStep / totalSteps) * 100;

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1: // Select Destination
        return formData.destination;
      case 2: // Select Travel Month & Date
        return formData.month && formData.date;
      case 3: // Trip Details
        return formData.departureCity && formData.duration && formData.groupType;
      case 4: // Group Size
        return formData.rooms > 0 && formData.adults > 0 && validationErrors.length === 0;
      case 5: // Contact Details
        return formData.fullName && formData.email && formData.phone && formData.phone.length === 10;
      default:
        return true;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto max-w-4xl px-4">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mr-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900">Group Booking Request</h1>
            <p className="text-gray-600 mt-2">Step {currentStep} of {totalSteps}: {steps[currentStep - 1].title}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Content */}
        <Card className="mb-8">
          <CardContent className="p-8">
            {steps[currentStep - 1].component}
          </CardContent>
        </Card>

        {/* Navigation */}
        {currentStep < totalSteps && (
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>
            
            <Button
              onClick={nextStep}
              disabled={!canProceed()}
              className="bg-zonekart-blue hover:bg-zonekart-blue/90"
            >
              Next
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default GroupBookingWizard;
