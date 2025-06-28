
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
        <div className="bg-gradient-to-r from-zonekart-blue to-zonekart-coral text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Bot className="h-12 w-12" />
              <Plane className="h-10 w-10" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              AI Travel Assistant
            </h1>
            <p className="text-xl md:text-2xl mb-6 max-w-3xl mx-auto">
              Your intelligent travel companion for seamless trip planning
            </p>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Let our AI help you search flights, find hotels, create itineraries, and send everything to your email - all through natural conversation!
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Plane className="h-12 w-12 text-zonekart-blue mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Flight Search</h3>
                <p className="text-gray-600 text-sm">
                  Find the best flights with real-time prices and schedules
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <MapPin className="h-12 w-12 text-zonekart-coral mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Hotel Booking</h3>
                <p className="text-gray-600 text-sm">
                  Discover perfect accommodations for your stay
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Calendar className="h-12 w-12 text-zonekart-blue mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Itinerary Planning</h3>
                <p className="text-gray-600 text-sm">
                  Get personalized day-by-day travel plans
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Mail className="h-12 w-12 text-zonekart-coral mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Email Delivery</h3>
                <p className="text-gray-600 text-sm">
                  Receive your complete travel plans via email
                </p>
              </CardContent>
            </Card>
          </div>

          {/* How It Works */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-zonekart-blue text-white rounded-full flex items-center justify-center mx-auto font-bold text-lg">
                  1
                </div>
                <h3 className="font-semibold">Tell Us Your Plans</h3>
                <p className="text-gray-600 text-sm">
                  Simply chat with our AI about where you want to go and when
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="w-12 h-12 bg-zonekart-coral text-white rounded-full flex items-center justify-center mx-auto font-bold text-lg">
                  2
                </div>
                <h3 className="font-semibold">Get Personalized Results</h3>
                <p className="text-gray-600 text-sm">
                  Our AI searches flights, hotels, and creates custom itineraries
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="w-12 h-12 bg-zonekart-blue text-white rounded-full flex items-center justify-center mx-auto font-bold text-lg">
                  3
                </div>
                <h3 className="font-semibold">Receive & Book</h3>
                <p className="text-gray-600 text-sm">
                  Get everything emailed to you and book with confidence
                </p>
              </div>
            </div>
          </div>

          {/* Chat Interface */}
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
              Start Planning Your Trip
            </h2>
            <TravelChatbot />
          </div>

          {/* Examples */}
          <div className="mt-12 text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Try These Examples</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-0">
                  <MessageSquare className="h-6 w-6 text-zonekart-blue mb-2" />
                  <p className="text-sm font-medium">"Plan a 5-day trip to Paris"</p>
                </CardContent>
              </Card>
              
              <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-0">
                  <MessageSquare className="h-6 w-6 text-zonekart-coral mb-2" />
                  <p className="text-sm font-medium">"Find flights from Mumbai to Dubai"</p>
                </CardContent>
              </Card>
              
              <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-0">
                  <MessageSquare className="h-6 w-6 text-zonekart-blue mb-2" />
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
