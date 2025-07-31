
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarIcon, Thermometer, CheckCircle, AlertCircle } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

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
    const monthWeatherData = [
      { temp: '22°C', season: 'Cool winter' },      // Jan
      { temp: '24°C', season: 'Pleasant weather' }, // Feb
      { temp: '26°C', season: 'Spring season' },    // Mar
      { temp: '28°C', season: 'Perfect weather' },  // Apr
      { temp: '30°C', season: 'Peak season' },      // May
      { temp: '32°C', season: 'Summer vibes' },     // Jun
      { temp: '31°C', season: 'Monsoon season' },   // Jul
      { temp: '29°C', season: 'Rainy season' },     // Aug
      { temp: '27°C', season: 'Pleasant weather' }, // Sep
      { temp: '26°C', season: 'Best time to visit' }, // Oct
      { temp: '24°C', season: 'Cool & comfortable' }, // Nov
      { temp: '22°C', season: 'Holiday season' }    // Dec
    ];

    for (let i = 0; i < 12; i++) {
      const monthDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + i, 1);
      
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

  // Calculate the default month for the calendar based on selected month
  const getCalendarDefaultMonth = () => {
    if (!formData.month) return new Date();
    
    const [year, month] = formData.month.split('-');
    return new Date(parseInt(year), parseInt(month) - 1, 1);
  };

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
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center justify-center text-red-700 mb-2">
              <AlertCircle className="h-5 w-5 mr-2" />
              <span className="font-medium">Please select a destination to continue planning your group trip.</span>
            </div>
            <p className="text-red-600 text-sm">
              Where is your group headed? Choose a destination to unlock the next step! 🗺️
            </p>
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
                  <CalendarIcon className="h-8 w-8 text-zonekart-blue mx-auto mb-2" />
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
          
          {/* Month validation message */}
          {formData.destination && !formData.month && (
            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-center text-amber-700">
                <AlertCircle className="h-4 w-4 mr-2" />
                <span className="text-sm font-medium">Almost there! Pick a month for your trip before choosing your dates.</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Date Selection with Calendar */}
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
          
          <div className="flex justify-center">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-[280px] justify-start text-left font-normal h-12",
                    !formData.date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {formData.date ? format(new Date(formData.date), "PPP") : <span>Pick your travel date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="center">
                <Calendar
                  mode="single"
                  selected={formData.date ? new Date(formData.date) : undefined}
                  onSelect={(date) => updateFormData('date', date?.toISOString())}
                  disabled={(date) => date < new Date()}
                  defaultMonth={getCalendarDefaultMonth()}
                  initialFocus
                  className="p-3 pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>
          
          {/* Date validation message */}
          {formData.month && !formData.date && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center text-blue-700">
                <AlertCircle className="h-4 w-4 mr-2" />
                <span className="text-sm font-medium">Choose your preferred dates to help us plan your perfect group getaway.</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Success Message */}
      {formData.month && formData.date && (
        <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center text-green-700">
            <CheckCircle className="h-5 w-5 mr-2" />
            <span className="font-medium">
              Perfect! {months.find(m => m.id === formData.month)?.name} ({format(new Date(formData.date), "PPP")}) selected for {formData.destination}
            </span>
          </div>
          <p className="text-green-600 text-sm mt-1">
            You're just a few clicks away from your perfect group getaway! 🎉
          </p>
        </div>
      )}

      {/* General friendly nudge for incomplete steps */}
      {formData.destination && (!formData.month || !formData.date) && (
        <div className="mt-6 p-3 bg-gray-50 border border-gray-200 rounded-lg">
          <div className="flex items-center text-gray-600">
            <AlertCircle className="h-4 w-4 mr-2" />
            <span className="text-sm">You're just a step away! Complete this section to unlock the next.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateStep;
