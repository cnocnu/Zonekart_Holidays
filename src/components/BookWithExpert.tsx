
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
import { MapPin, Phone, MessageCircle, Calendar } from 'lucide-react';
import ContactForm from './ContactForm';

interface BookWithExpertProps {
  triggerClassName?: string;
}

const BookWithExpert = ({ triggerClassName }: BookWithExpertProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className={triggerClassName}>
          <MapPin className="mr-2 h-4 w-4" /> 
          Book with Expert
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            Book with Our Travel Expert
          </DialogTitle>
          <DialogDescription className="text-center text-gray-600">
            Get personalized travel recommendations and exclusive deals from our expert travel consultants
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-6 py-4">
          {/* Expert Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-3 p-3 bg-zonekart-blue/5 rounded-lg">
              <div className="bg-zonekart-blue/10 p-2 rounded-full">
                <Phone className="h-5 w-5 text-zonekart-blue" />
              </div>
              <div>
                <h4 className="font-medium">Free Consultation</h4>
                <p className="text-sm text-gray-600">24/7 expert support</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-zonekart-coral/5 rounded-lg">
              <div className="bg-zonekart-coral/10 p-2 rounded-full">
                <MessageCircle className="h-5 w-5 text-zonekart-coral" />
              </div>
              <div>
                <h4 className="font-medium">Customized Packages</h4>
                <p className="text-sm text-gray-600">Tailored to your needs</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-zonekart-teal/5 rounded-lg">
              <div className="bg-zonekart-teal/10 p-2 rounded-full">
                <Calendar className="h-5 w-5 text-zonekart-teal" />
              </div>
              <div>
                <h4 className="font-medium">Best Price Guarantee</h4>
                <p className="text-sm text-gray-600">Competitive pricing</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-zonekart-sunset/5 rounded-lg">
              <div className="bg-zonekart-sunset/10 p-2 rounded-full">
                <MapPin className="h-5 w-5 text-zonekart-sunset" />
              </div>
              <div>
                <h4 className="font-medium">Local Expertise</h4>
                <p className="text-sm text-gray-600">Insider knowledge</p>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="border-t pt-6">
            <ContactForm />
          </div>
          
          {/* Direct Contact Options */}
          <div className="border-t pt-4">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-3">Or call us directly for immediate assistance</p>
              <div className="flex justify-center space-x-4">
                <a 
                  href="tel:+919966865599" 
                  className="flex items-center space-x-2 bg-zonekart-blue text-white px-4 py-2 rounded-lg hover:bg-zonekart-dark-blue transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 9966865599</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BookWithExpert;
