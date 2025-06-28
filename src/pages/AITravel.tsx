
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TravelChatbot from '@/components/ai-travel/TravelChatbot';
import { Card, CardContent } from "@/components/ui/card";
import { Plane, Bot, MessageSquare, Mail, MapPin, Calendar } from "lucide-react";

const AITravel = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="pt-24 pb-12">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-zonekart-blue to-zonekart-coral text-white py-12">
          <div className="container mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Bot className="h-10 w-10" />
              <Plane className="h-8 w-8" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              AI Travel Assistant
            </h1>
            <p className="text-lg md:text-xl mb-4 max-w-2xl mx-auto">
              Your intelligent companion for seamless trip planning
            </p>
            <p className="text-sm opacity-90 max-w-xl mx-auto">
              Get flights, hotels, itineraries, and complete travel packages through natural conversation!
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="text-center p-4 hover:shadow-lg transition-shadow">
              <CardContent className="pt-4">
                <Plane className="h-8 w-8 text-zonekart-blue mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Flight Search</h3>
                <p className="text-gray-600 text-sm">
                  Find the best flights with real-time prices
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-4 hover:shadow-lg transition-shadow">
              <CardContent className="pt-4">
                <MapPin className="h-8 w-8 text-zonekart-coral mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Hotel Booking</h3>
                <p className="text-gray-600 text-sm">
                  Perfect accommodations for your stay
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-4 hover:shadow-lg transition-shadow">
              <CardContent className="pt-4">
                <Calendar className="h-8 w-8 text-zonekart-blue mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Itinerary Planning</h3>
                <p className="text-gray-600 text-sm">
                  Personalized day-by-day travel plans
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-4 hover:shadow-lg transition-shadow">
              <CardContent className="pt-4">
                <Mail className="h-8 w-8 text-zonekart-coral mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Email Delivery</h3>
                <p className="text-gray-600 text-sm">
                  Complete travel plans via email
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Chat Interface Container */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
              Start Planning Your Trip
            </h2>
            <div className="h-[600px]">
              <TravelChatbot />
            </div>
          </div>

          {/* Example Queries */}
          <div className="mt-8 text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Try These Examples</h3>
            <div className="grid md:grid-cols-3 gap-3 max-w-3xl mx-auto">
              <Card className="p-3 hover:shadow-md transition-shadow cursor-pointer bg-white">
                <CardContent className="p-0">
                  <MessageSquare className="h-5 w-5 text-zonekart-blue mb-2" />
                  <p className="text-sm font-medium">"Plan a 5-day trip to Paris"</p>
                </CardContent>
              </Card>
              
              <Card className="p-3 hover:shadow-md transition-shadow cursor-pointer bg-white">
                <CardContent className="p-0">
                  <MessageSquare className="h-5 w-5 text-zonekart-coral mb-2" />
                  <p className="text-sm font-medium">"Find flights from Mumbai to Dubai"</p>
                </CardContent>
              </Card>
              
              <Card className="p-3 hover:shadow-md transition-shadow cursor-pointer bg-white">
                <CardContent className="p-0">
                  <MessageSquare className="h-5 w-5 text-zonekart-blue mb-2" />
                  <p className="text-sm font-medium">"Book hotels in Bangkok for 3 nights"</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AITravel;
