
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Thermometer, CheckCircle } from "lucide-react";

interface DateStepProps {
  formData: any;
  updateFormData: (field: string, value: any) => void;
}

const DateStep = ({ formData, updateFormData }: DateStepProps) => {
  // Generate months starting from current date
  const generateMonths = () => {
    const currentDate = new Date();
    const months = [];
    
    // Weather data for different months (generalized for popular destinations)
    const monthWeatherData = {
      0: { temp: '22°C', season: 'Cool winter' },
      1: { temp: '24°C', season: 'Pleasant weather' },
      2: { temp: '26°C', season: 'Spring season' },
      3: { temp: '28°C', season: 'Perfect weather' },
      4: { temp: '30°C', season: 'Peak season' },
      5: { temp: '32°C', season: 'Summer vibes' },
      6: { temp: '31°C', season: 'Monsoon season' },
      7: { temp: '29°C', season: 'Rainy season' },
      8: { temp: '27°C', season: 'Pleasant weather' },
      9: { temp: '26°C', season: 'Best time to visit' },
      10: { temp: '24°C', season: 'Cool & comfortable' },
      11: { temp: '22°C', season: 'Holiday season' }
    };

    for (let i = 0; i < 9; i++) {
      const monthDate = new Date(currentDate);
      monthDate.setMonth(monthDate.getMonth() + i);
      
      const monthName = monthDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      const monthIndex = monthDate.getMonth();
      const monthId = monthDate.getFullYear() + '-' + String(monthDate.getMonth() + 1).padStart(2, '0');
      
      months.push({
        name: monthName,
        temp: monthWeatherData[monthIndex].temp,
        season: monthWeatherData[monthIndex].season,
        id: monthId
      });
    }
    
    return months;
  };

  const months = generateMonths();

  const dates = [
    '15-18', '22-25', '29-02', '05-08', '12-15', '19-22', '26-29'
  ];

  return (
    <div>
      {/* Progress Indicator */}
      <div className="text-center mb-6">
        <div className="text-sm text-gray-500 mb-2">Step 2 of 6</div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-zonekart-blue h-2 rounded-full" style={{ width: '33%' }}></div>
        </div>
      </div>

      {/* Header with dynamic messaging */}
      <div className="text-center mb-8">
        {!formData.destination ? (
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-amber-700 font-medium">Please select a destination first to continue.</p>
          </div>
        ) : !formData.month ? (
          <>
            <h2 className="text-2xl font-bold mb-4">
              📅 Great choice! When would you like to travel to {formData.destination}?
            </h2>
            <p className="text-gray-600">
              Choose the month that works best for your group. You'll see the best weather info for each!
            </p>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-4">
              🗓️ Almost there! Now, pick your specific travel dates
            </h2>
            <p className="text-gray-600">
              Select your preferred dates in {months.find(m => m.id === formData.month)?.name} for {formData.destination}
            </p>
          </>
        )}
      </div>

      {/* Month Selection */}
      {formData.destination && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Choose your travel month</h3>
            {formData.month && (
              <div className="flex items-center text-green-600">
                <CheckCircle className="h-4 w-4 mr-1" />
                <span className="text-sm">Month selected</span>
              </div>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {months.map((month) => (
              <Card
                key={month.id}
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  formData.month === month.id
                    ? 'ring-2 ring-zonekart-blue border-zonekart-blue bg-zonekart-blue/5'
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
                  {formData.month === month.id && (
                    <div className="mt-2">
                      <CheckCircle className="h-5 w-5 text-zonekart-blue mx-auto" />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Date Selection */}
      {formData.month && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Select specific dates</h3>
            {formData.date && (
              <div className="flex items-center text-green-600">
                <CheckCircle className="h-4 w-4 mr-1" />
                <span className="text-sm">Dates selected</span>
              </div>
            )}
          </div>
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

      {/* Success Message */}
      {formData.month && formData.date && (
        <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center text-green-700">
            <CheckCircle className="h-5 w-5 mr-2" />
            <span className="font-medium">
              Perfect! {months.find(m => m.id === formData.month)?.name} ({formData.date}) selected for {formData.destination}
            </span>
          </div>
          <p className="text-green-600 text-sm mt-1">
            You're just a few clicks away from your perfect group getaway! 🎉
          </p>
        </div>
      )}

      {/* Validation Messages */}
      {!formData.destination && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center text-blue-700">
            <Calendar className="h-5 w-5 mr-2" />
            <span className="font-medium">Please select a destination to continue.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateStep;
