
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { User, Mail, Phone } from "lucide-react";

interface UserDetailsStepProps {
  formData: any;
  updateFormData: (field: string, value: any) => void;
}

const UserDetailsStep = ({ formData, updateFormData }: UserDetailsStepProps) => {
  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-4">Almost done! Your contact details</h2>
        <p className="text-gray-600">We'll use this information to send you your customized itinerary</p>
      </div>

      <Card className="max-w-2xl mx-auto border-gray-200">
        <CardContent className="p-8 space-y-6">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-base font-semibold flex items-center">
              <User className="h-5 w-5 mr-2 text-zonekart-blue" />
              Full Name *
            </Label>
            <Input
              id="name"
              type="text"
              value={formData.fullName || ''}
              onChange={(e) => updateFormData('fullName', e.target.value)}
              placeholder="Enter your full name"
              className="h-12 text-base border-2 border-gray-200 rounded-lg focus:border-zonekart-blue focus:ring-2 focus:ring-zonekart-blue/20"
              required
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-base font-semibold flex items-center">
              <Mail className="h-5 w-5 mr-2 text-zonekart-blue" />
              Email Address *
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email || ''}
              onChange={(e) => updateFormData('email', e.target.value)}
              placeholder="Enter your email address"
              className="h-12 text-base border-2 border-gray-200 rounded-lg focus:border-zonekart-blue focus:ring-2 focus:ring-zonekart-blue/20"
              required
            />
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-base font-semibold flex items-center">
              <Phone className="h-5 w-5 mr-2 text-zonekart-blue" />
              Phone Number (10 digits) *
            </Label>
            <div className="flex">
              <div className="flex items-center bg-gray-100 border-2 border-r-0 border-gray-200 rounded-l-lg px-3">
                <span className="text-gray-600">+91</span>
              </div>
              <Input
                id="phone"
                type="tel"
                value={formData.phone || ''}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '').slice(0, 10);
                  updateFormData('phone', value);
                }}
                placeholder="Enter 10-digit phone number"
                className="h-12 text-base border-2 border-gray-200 rounded-r-lg rounded-l-none focus:border-zonekart-blue focus:ring-2 focus:ring-zonekart-blue/20"
                maxLength={10}
                required
              />
            </div>
            {formData.phone && formData.phone.length !== 10 && (
              <p className="text-sm text-red-600">Phone number must be exactly 10 digits</p>
            )}
          </div>

          {/* Terms and Conditions */}
          <div className="flex items-start space-x-3 pt-4">
            <Checkbox
              id="terms"
              checked={formData.agreeToTerms || false}
              onCheckedChange={(checked) => updateFormData('agreeToTerms', checked)}
              className="mt-1"
            />
            <Label htmlFor="terms" className="text-sm text-gray-600 leading-relaxed cursor-pointer">
              I agree to the{' '}
              <a href="#" className="text-zonekart-blue hover:underline">
                Terms & Conditions
              </a>{' '}
              and{' '}
              <a href="#" className="text-zonekart-blue hover:underline">
                Privacy Policy
              </a>
              . I consent to receiving promotional emails and WhatsApp messages from Zonekart Holidays.
            </Label>
          </div>

          {/* Additional Information */}
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
            <h4 className="font-semibold text-gray-800 mb-2">What happens next?</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Our travel experts will review your requirements</li>
              <li>• You'll receive a customized itinerary within 24 hours</li>
              <li>• We'll contact you to discuss and finalize the details</li>
              <li>• No charges until you confirm your booking</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserDetailsStep;
