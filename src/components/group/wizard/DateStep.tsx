
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Thermometer } from "lucide-react";

interface DateStepProps {
  formData: any;
  updateFormData: (field: string, value: any) => void;
}

const DateStep = ({ formData, updateFormData }: DateStepProps) => {
  const months = [
    { name: 'April 2025', temp: '28°C', season: 'Perfect weather', id: 'apr-2025' },
    { name: 'May 2025', temp: '30°C', season: 'Peak season', id: 'may-2025' },
    { name: 'June 2025', temp: '32°C', season: 'Summer vibes', id: 'jun-2025' },
    { name: 'July 2025', temp: '31°C', season: 'Monsoon season', id: 'jul-2025' },
    { name: 'August 2025', temp: '29°C', season: 'Rainy season', id: 'aug-2025' },
    { name: 'September 2025', temp: '27°C', season: 'Pleasant weather', id: 'sep-2025' },
    { name: 'October 2025', temp: '26°C', season: 'Best time to visit', id: 'oct-2025' },
    { name: 'November 2025', temp: '24°C', season: 'Cool & comfortable', id: 'nov-2025' },
    { name: 'December 2025', temp: '22°C', season: 'Holiday season', id: 'dec-2025' }
  ];

  const dates = [
    '15-18', '22-25', '29-02', '05-08', '12-15', '19-22', '26-29'
  ];

  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-4">When would you like to travel?</h2>
        <p className="text-gray-600">Select your preferred travel month and dates</p>
      </div>

      {/* Month Selection */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4">Choose your travel month</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {months.map((month) => (
            <Card
              key={month.id}
              className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                formData.month === month.id
                  ? 'ring-2 ring-zonekart-blue border-zonekart-blue'
                  : 'border-gray-200 hover:border-zonekart-blue/50'
              }`}
              onClick={() => updateFormData('month', month.id)}
            >
              <CardContent className="p-4 text-center">
                <Calendar className="h-8 w-8 text-zonekart-blue mx-auto mb-2" />
                <h4 className="font-semibold mb-1">{month.name}</h4>
                <div className="flex items-center justify-center text-sm text-gray-600 mb-1">
                  <Thermometer className="h-4 w-4 mr-1" />
                  <span>{month.temp}</span>
                </div>
                <p className="text-xs text-gray-500">{month.season}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Date Selection */}
      {formData.month && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4">Select specific dates</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {dates.map((date) => (
              <Button
                key={date}
                variant={formData.date === date ? "default" : "outline"}
                onClick={() => updateFormData('date', date)}
                className={`h-16 ${
                  formData.date === date 
                    ? 'bg-zonekart-blue hover:bg-zonekart-blue/90' 
                    : 'hover:border-zonekart-blue hover:text-zonekart-blue'
                }`}
              >
                <div className="text-center">
                  <div className="text-sm font-semibold">{date}</div>
                  <div className="text-xs opacity-75">4 Days</div>
                </div>
              </Button>
            ))}
          </div>
        </div>
      )}

      {formData.month && formData.date && (
        <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center text-green-700">
            <Calendar className="h-5 w-5 mr-2" />
            <span className="font-medium">
              Selected: {months.find(m => m.id === formData.month)?.name} ({formData.date})
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateStep;
