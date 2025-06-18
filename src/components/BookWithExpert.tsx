
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { MapPin, Phone, MessageCircle, Calendar, Users, Star, Heart, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { submitContactMessage } from '@/services/contactService';

interface BookWithExpertProps {
  triggerClassName?: string;
}

const BookWithExpert = ({ triggerClassName }: BookWithExpertProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    destination: '',
    travelDate: '',
    travelers: '',
    specialRequests: '',
    name: '',
    email: '',
    phone: '',
  });

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const contactMessage = {
        name: formData.name,
        email: formData.email,
        phone_number: formData.phone,
        interested_package: `${formData.destination} - ${formData.travelDate}`,
        message: `Travel Details:
Destination: ${formData.destination}
Travel Date: ${formData.travelDate}
Travelers: ${formData.travelers}
Special Requests: ${formData.specialRequests || 'None'}`,
      };

      const result = await submitContactMessage(contactMessage);
      
      if (result.success) {
        setCurrentStep(5);
        toast({
          title: "Request Submitted Successfully!",
          description: "Our travel expert will contact you soon.",
        });
      } else {
        throw new Error('Failed to submit request');
      }
    } catch (error) {
      toast({
        title: "Failed to Submit Request",
        description: "Please try again or call us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setCurrentStep(1);
    setFormData({
      destination: '',
      travelDate: '',
      travelers: '',
      specialRequests: '',
      name: '',
      email: '',
      phone: '',
    });
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="text-center space-y-6">
            <div className="text-6xl mb-4">✈️</div>
            <h3 className="text-2xl font-bold text-zonekart-blue">Need help planning the perfect trip?</h3>
            <p className="text-lg text-gray-600">
              Let our travel experts craft a personalized holiday just for you!
            </p>
            <Button 
              onClick={handleNext}
              className="w-full bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral text-white text-lg py-3"
            >
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        );

      case 2:
        return (
          <div className="text-center space-y-6">
            <div className="text-6xl mb-4">🧑‍💼</div>
            <h3 className="text-2xl font-bold text-zonekart-blue">Book with an Expert for a Hassle-Free Experience!</h3>
            <p className="text-gray-600 leading-relaxed">
              Share your travel dreams and preferences—our experts will handle every detail, 
              from flights and hotels to unique local experiences.
            </p>
            <p className="text-lg font-medium text-zonekart-coral">
              Tell us what you're looking for, and we'll do the rest!
            </p>
            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleBack} className="flex-1">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button onClick={handleNext} className="flex-1 bg-zonekart-blue hover:bg-zonekart-dark-blue">
                Continue <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-2xl font-bold text-zonekart-blue">Let's Get Started!</h3>
              <p className="text-sm text-gray-500 mt-2">Step 1 of 2: Tell Us Your Preferences</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Where do you want to go?</label>
                <Input
                  placeholder="e.g., Bali, Thailand, Singapore..."
                  value={formData.destination}
                  onChange={(e) => handleInputChange('destination', e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">When are you planning to travel?</label>
                <Select onValueChange={(value) => handleInputChange('travelDate', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select travel dates" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="april-june-2025">April - June 2025</SelectItem>
                    <SelectItem value="july-september-2025">July - September 2025</SelectItem>
                    <SelectItem value="october-december-2025">October - December 2025</SelectItem>
                    <SelectItem value="january-march-2026">January - March 2026</SelectItem>
                    <SelectItem value="flexible">I'm flexible with dates</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Who's traveling with you?</label>
                <Select onValueChange={(value) => handleInputChange('travelers', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select travelers" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="solo">Just me (Solo travel)</SelectItem>
                    <SelectItem value="couple">Me and my partner (2 people)</SelectItem>
                    <SelectItem value="family-small">Small family (3-4 people)</SelectItem>
                    <SelectItem value="family-large">Large family (5+ people)</SelectItem>
                    <SelectItem value="friends">Group of friends</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Any special requests or must-see spots?</label>
                <Textarea
                  placeholder="Tell us about your interests, special occasions, accessibility needs, or anything else..."
                  value={formData.specialRequests}
                  onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                  className="min-h-[80px]"
                />
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleBack} className="flex-1">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button 
                onClick={handleNext} 
                className="flex-1 bg-zonekart-blue hover:bg-zonekart-dark-blue"
                disabled={!formData.destination || !formData.travelDate || !formData.travelers}
              >
                Continue <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <p className="text-center text-sm text-gray-500">
              No hidden fees. No obligation to book. Just expert advice!
            </p>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl font-bold text-zonekart-blue">Fill in your details below and our expert will reach out with a tailor-made plan!</h3>
              <p className="text-sm text-gray-500 mt-2">Step 2 of 2: Your Contact Information</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Your Name *</label>
                <Input
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email Address *</label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Phone Number *</label>
                <Input
                  placeholder="Enter your phone number with country code"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                />
              </div>
            </div>

            {/* Why Book with Expert Section */}
            <div className="bg-gradient-to-r from-zonekart-blue/5 to-zonekart-teal/5 p-4 rounded-lg">
              <div className="text-center mb-3">
                <div className="text-2xl mb-2">🌟</div>
                <h4 className="font-bold text-zonekart-blue">Why Book with a Zonekart Expert?</h4>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-zonekart-teal" />
                  <span>100% customized trips</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-zonekart-teal" />
                  <span>Best deals & savings</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-zonekart-teal" />
                  <span>24/7 support</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-zonekart-teal" />
                  <span>Local insider tips</span>
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleBack} className="flex-1">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button 
                onClick={handleSubmit} 
                className="flex-1 bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral"
                disabled={!formData.name || !formData.email || !formData.phone || isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Request'} <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <p className="text-center text-sm text-gray-500">
              No hidden fees. No obligation to book. Just expert advice!
            </p>
          </div>
        );

      case 5:
        return (
          <div className="text-center space-y-6">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold text-zonekart-blue">Thank you for sharing your plans!</h3>
            <p className="text-lg text-gray-600">
              Our travel expert will contact you soon to create your dream trip. 
              Sit back and relax—your holiday is in expert hands.
            </p>
            
            <div className="bg-zonekart-blue/5 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Need immediate assistance?</p>
              <a 
                href="tel:+919966865599" 
                className="inline-flex items-center space-x-2 bg-zonekart-blue text-white px-4 py-2 rounded-lg hover:bg-zonekart-dark-blue transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>Call +91 9966865599</span>
              </a>
            </div>

            <Button 
              onClick={() => {
                resetForm();
                setIsOpen(false);
              }}
              className="w-full bg-zonekart-coral hover:bg-zonekart-coral/90"
            >
              Close
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      setIsOpen(open);
      if (!open) resetForm();
    }}>
      <DialogTrigger asChild>
        <Button className={triggerClassName}>
          <MapPin className="mr-2 h-4 w-4" /> 
          Book with Expert
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader className="sr-only">
          <DialogTitle>Book with Expert</DialogTitle>
          <DialogDescription>Plan your perfect trip with our travel experts</DialogDescription>
        </DialogHeader>
        
        <div className="py-4">
          {renderStep()}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BookWithExpert;
