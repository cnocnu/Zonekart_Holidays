
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Search } from "lucide-react";

const MyBooking = () => {
  const [email, setEmail] = useState('');
  const [bookingReference, setBookingReference] = useState('');

  const handleViewBooking = () => {
    if (!email || !bookingReference) {
      alert('Please fill in both email address and booking reference number');
      return;
    }
    // TODO: Implement booking lookup functionality
    console.log('Looking up booking:', { email, bookingReference });
  };

  return (
    <div className="min-h-[60vh] bg-gradient-to-br from-zonekart-light-blue/10 to-zonekart-teal/5 py-16 px-4">
      <div className="container mx-auto max-w-2xl">
        <Card className="bg-white shadow-xl border-0 rounded-2xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-zonekart-light-blue/5 to-zonekart-teal/5 pb-6">
            <div className="text-center">
              <div className="inline-block bg-zonekart-blue/10 px-6 py-3 rounded-full mb-4">
                <p className="text-zonekart-blue font-semibold text-lg">
                  View/print your booking without signing in
                </p>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="p-8 space-y-6">
            <div className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="email" className="block text-base font-medium text-zonekart-dark-gray">
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="h-12 text-base border-2 border-gray-200 rounded-lg focus:border-zonekart-blue focus:ring-2 focus:ring-zonekart-blue/20 transition-all duration-300"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="bookingRef" className="block text-base font-medium text-zonekart-dark-gray">
                  Booking Reference Number
                </label>
                <Input
                  id="bookingRef"
                  type="text"
                  value={bookingReference}
                  onChange={(e) => setBookingReference(e.target.value)}
                  placeholder="Enter your booking reference number"
                  className="h-12 text-base border-2 border-gray-200 rounded-lg focus:border-zonekart-blue focus:ring-2 focus:ring-zonekart-blue/20 transition-all duration-300"
                />
              </div>
            </div>
            
            <Button
              onClick={handleViewBooking}
              className="w-full h-14 text-lg font-semibold bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
            >
              <Search className="mr-2 h-5 w-5" />
              View Booking
            </Button>
            
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
              <p className="text-sm text-gray-600 text-center leading-relaxed">
                You just need your Reference Number and Email ID given at the time of booking to retrieve a particular booking.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MyBooking;
