
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Building, Heart, GraduationCap, ArrowRight, Star, Calendar, MapPin, Phone, CheckCircle } from "lucide-react";
import GroupBookingWizard from './group/GroupBookingWizard';

const OrganizeGroup = () => {
  const [showWizard, setShowWizard] = useState(false);

  const groupTypes = [
    {
      id: 'corporate',
      title: 'Company/Team Offsite',
      description: 'Perfect for team building and corporate retreats',
      icon: Building,
      color: 'bg-blue-500'
    },
    {
      id: 'friends-family',
      title: 'Friends & Family',
      description: 'Create memories with your loved ones',
      icon: Heart,
      color: 'bg-red-500'
    },
    {
      id: 'community',
      title: 'Community Groups',
      description: 'Clubs, societies, and community organizations',
      icon: Users,
      color: 'bg-green-500'
    },
    {
      id: 'educational',
      title: 'Educational Groups',
      description: 'Schools, colleges, and educational institutions',
      icon: GraduationCap,
      color: 'bg-purple-500'
    }
  ];

  const benefits = [
    {
      title: 'Curated Group Experiences',
      description: 'Specially designed itineraries for group travel',
      icon: Star
    },
    {
      title: 'Significant Group Savings',
      description: 'Special rates and discounts for group bookings',
      icon: CheckCircle
    },
    {
      title: 'Handpicked Properties',
      description: 'Carefully selected accommodations and venues',
      icon: MapPin
    },
    {
      title: '24/7 Support',
      description: 'Round-the-clock assistance throughout your journey',
      icon: Phone
    }
  ];

  const groupGallery = [
    { image: "/lovable-uploads/a96b3a1f-f8b1-4c57-92be-064e06897087.png", title: "Corporate Retreat in Bali", count: "45 members" },
    { image: "/lovable-uploads/a96b3a1f-f8b1-4c57-92be-064e06897087.png", title: "Family Reunion Singapore", count: "32 members" },
    { image: "/lovable-uploads/a96b3a1f-f8b1-4c57-92be-064e06897087.png", title: "Friends Trip Thailand", count: "18 members" },
    { image: "/lovable-uploads/a96b3a1f-f8b1-4c57-92be-064e06897087.png", title: "Educational Tour Vietnam", count: "120 students" }
  ];

  if (showWizard) {
    return <GroupBookingWizard onBack={() => setShowWizard(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zonekart-light-blue/10 to-zonekart-teal/5 py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header & CTA */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Plan Your <span className="gradient-text">Group Getaway</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Whether it's a corporate offsite, family reunion, or friends' adventure, we make group travel planning effortless and memorable.
          </p>
          <Button
            onClick={() => setShowWizard(true)}
            className="bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral text-white text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <Users className="mr-2 h-5 w-5" />
            Start Planning Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {/* Group Types */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Choose Your Group Type</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {groupTypes.map((type) => (
              <Card key={type.id} className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 ${type.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <type.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{type.title}</h3>
                  <p className="text-gray-600 text-sm">{type.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Zonekart for Group Travel?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center border-0 bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-zonekart-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="h-6 w-6 text-zonekart-blue" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Social Proof Gallery */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Recent Group Adventures</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {groupGallery.map((trip, index) => (
              <Card key={index} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="relative h-48">
                  <img
                    src={trip.image}
                    alt={trip.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                    {trip.count}
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-800">{trip.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-zonekart-blue to-zonekart-teal border-0 text-white">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold mb-4">Ready to Create Unforgettable Memories?</h2>
              <p className="text-xl mb-8 opacity-90">
                Join thousands of satisfied groups who trusted us with their perfect getaway.
              </p>
              <Button
                onClick={() => setShowWizard(true)}
                className="bg-white text-zonekart-blue hover:bg-gray-100 text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Calendar className="mr-2 h-5 w-5" />
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default OrganizeGroup;
