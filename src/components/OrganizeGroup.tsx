
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Building, Heart, GraduationCap, ArrowRight, Star, CheckCircle, MapPin, Phone, HandHeart, DollarSign, Clock } from "lucide-react";
import GroupBookingWizard from './group/GroupBookingWizard';

const OrganizeGroup = () => {
  const [showWizard, setShowWizard] = useState(false);

  const groupTypes = [
    {
      id: 'corporate',
      title: 'Company & Team Offsites',
      description: 'Perfect for teams of 20–1,000 people looking for memorable corporate retreats and team building experiences.',
      icon: Building,
    },
    {
      id: 'friends-family',
      title: 'Friends & Family',
      description: 'Ideal for groups of 10+ people wanting to create unforgettable memories together with customized experiences.',
      icon: Heart,
    },
    {
      id: 'community',
      title: 'Community Groups',
      description: 'Specialized arrangements for community associations with tailored food preferences and accommodation needs.',
      icon: Users,
    },
    {
      id: 'educational',
      title: 'Educational & Institutional Groups',
      description: 'Curated programs designed specifically for educational institutions and student groups.',
      icon: GraduationCap,
    }
  ];

  const benefits = [
    {
      title: 'Curated for You',
      description: 'Tailor-made experiences for your group\'s unique needs.',
      icon: HandHeart,
      color: 'text-blue-500'
    },
    {
      title: 'Big Savings',
      description: 'Enjoy exclusive group discounts and best rates.',
      icon: DollarSign,
      color: 'text-yellow-500'
    },
    {
      title: 'Handpicked Products',
      description: 'Only the finest stays, activities, and experiences.',
      icon: MapPin,
      color: 'text-orange-500'
    },
    {
      title: '24/7 Service',
      description: 'Our experts are always here to help, day or night.',
      icon: Clock,
      color: 'text-teal-500'
    }
  ];

  const groupGallery = [
    { image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop", title: "Team Offsite in Goa", count: "45 members" },
    { image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=600&fit=crop", title: "Family Reunion in Bali", count: "32 members" },
    { image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop", title: "Friends Trip Thailand", count: "18 members" },
    { image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&h=600&fit=crop", title: "Educational Tour Vietnam", count: "120 students" }
  ];

  if (showWizard) {
    return <GroupBookingWizard onBack={() => setShowWizard(false)} />;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div 
        className="relative h-[600px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&h=800&fit=crop')`
        }}
      >
        <div className="absolute inset-0 flex items-center justify-start px-4 md:px-16">
          <div className="text-white max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Ready for a group adventure? ✈️
            </h1>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed">
              Plan your group getaway now!
            </p>
            <Button
              onClick={() => setShowWizard(true)}
              className="bg-white text-gray-800 hover:bg-gray-100 text-lg px-8 py-4 rounded-md font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Plan Your Group Getaway
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto max-w-6xl py-16 px-4">
        {/* Group Types Section */}
        <div className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Image */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop"
                alt="Group Travel"
                className="w-full h-[500px] object-cover rounded-lg shadow-lg"
              />
            </div>
            
            {/* Right side - Content */}
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
                We organize unforgettable trips for every kind of group: 🌴
              </h2>
              
              {groupTypes.map((type) => (
                <div key={type.id} className="space-y-3">
                  <h3 className="text-xl font-semibold text-gray-800 flex items-center">
                    <type.icon className="h-6 w-6 mr-3 text-zonekart-blue" />
                    {type.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed ml-9">
                    {type.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Why Choose Zonekart for Your Group? 🏨
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gray-50">
                <CardContent className="p-8">
                  <div className={`w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-lg bg-white shadow-md`}>
                    <benefit.icon className={`h-8 w-8 ${benefit.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">{benefit.title}</h3>
                  <hr className="w-12 h-1 bg-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Social Proof Gallery */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Groups Who've Traveled With Zonekart 👨‍👩‍👧‍👦</h2>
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
              <h2 className="text-3xl font-bold mb-4">Start Planning Your Group Now!</h2>
              <p className="text-xl mb-8 opacity-90">
                Join thousands of satisfied groups who trusted us with their perfect getaway.
              </p>
              <Button
                onClick={() => setShowWizard(true)}
                className="bg-white text-zonekart-blue hover:bg-gray-100 text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Users className="mr-2 h-5 w-5" />
                Get Started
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
