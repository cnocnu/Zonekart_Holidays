
import React, { useState, useCallback, memo } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, MapPin, Users, Clock } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";

interface HeroSearchBarProps {
  onSearch?: (destination: string, duration: string) => void;
}

const HeroSearchBar = memo(({ onSearch }: HeroSearchBarProps) => {
  const [leavingFrom, setLeavingFrom] = useState('');
  const [destination, setDestination] = useState('');
  const [departureDate, setDepartureDate] = useState<Date>();
  const [duration, setDuration] = useState('');
  const [travelers, setTravelers] = useState('');

  const handleSearch = useCallback(() => {
    console.log('Search params:', {
      leavingFrom,
      destination,
      departureDate,
      duration,
      travelers
    });
    
    if (onSearch && destination && duration) {
      onSearch(destination, duration);
    }
  }, [onSearch, destination, duration, leavingFrom, departureDate, travelers]);

  const handleLeavingFromChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setLeavingFrom(e.target.value);
  }, []);

  const handleDestinationChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setDestination(e.target.value);
  }, []);

  const handleDurationChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    setDuration(e.target.value);
  }, []);

  const handleTravelersChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    setTravelers(e.target.value);
  }, []);

  const handleDateSelect = useCallback((date: Date | undefined) => {
    setDepartureDate(date);
  }, []);

  return (
    <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 mx-4 max-w-6xl">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
        {/* Leaving From */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 flex items-center">
            <MapPin className="h-4 w-4 mr-1 text-zonekart-blue" />
            Leaving From
          </label>
          <Input
            placeholder="City name"
            value={leavingFrom}
            onChange={handleLeavingFromChange}
            className="border-gray-200 focus:border-zonekart-blue"
          />
        </div>

        {/* Destination */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 flex items-center">
            <MapPin className="h-4 w-4 mr-1 text-zonekart-coral" />
            Destination
          </label>
          <Input
            placeholder="Destination name"
            value={destination}
            onChange={handleDestinationChange}
            className="border-gray-200 focus:border-zonekart-blue"
          />
        </div>

        {/* Leaving on */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 flex items-center">
            <Calendar className="h-4 w-4 mr-1 text-zonekart-blue" />
            Leaving on
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal border-gray-200 focus:border-zonekart-blue"
              >
                <Calendar className="mr-2 h-4 w-4" />
                {departureDate ? format(departureDate, "dd MMM yyyy") : "Select date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent
                mode="single"
                selected={departureDate}
                onSelect={handleDateSelect}
                disabled={(date) => date < new Date()}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Duration */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 flex items-center">
            <Clock className="h-4 w-4 mr-1 text-zonekart-blue" />
            Duration
          </label>
          <select
            value={duration}
            onChange={handleDurationChange}
            className="w-full h-10 px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-zonekart-blue/20 focus:border-zonekart-blue"
          >
            <option value="">Select duration</option>
            <option value="2-3 nights">2 - 3 nights</option>
            <option value="4-5 nights">4 - 5 nights</option>
            <option value="5-6 nights">5 - 6 nights</option>
            <option value="6-7 nights">6 - 7 nights</option>
            <option value="1 week">1 week</option>
            <option value="2 weeks">2 weeks</option>
            <option value="3+ weeks">3+ weeks</option>
          </select>
        </div>

        {/* Number of Travelers */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 flex items-center">
            <Users className="h-4 w-4 mr-1 text-zonekart-blue" />
            Number of Travelers
          </label>
          <select
            value={travelers}
            onChange={handleTravelersChange}
            className="w-full h-10 px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-zonekart-blue/20 focus:border-zonekart-blue"
          >
            <option value="">Select travelers</option>
            <option value="1">1 Traveler</option>
            <option value="2">2 Travelers</option>
            <option value="3">3 Travelers</option>
            <option value="4">4 Travelers</option>
            <option value="5">5 Travelers</option>
            <option value="6">6 Travelers</option>
            <option value="7">7 Travelers</option>
            <option value="8">8 Travelers</option>
            <option value="9">9 Travelers</option>
            <option value="10">10 Travelers</option>
          </select>
        </div>
      </div>

      {/* Search Button */}
      <div className="mt-6 flex justify-center">
        <Button
          onClick={handleSearch}
          className="bg-red-600 hover:bg-red-700 text-white px-12 py-3 text-lg font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
        >
          Search
        </Button>
      </div>
    </div>
  );
});

HeroSearchBar.displayName = 'HeroSearchBar';

export default HeroSearchBar;
