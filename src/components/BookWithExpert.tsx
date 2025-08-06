import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { MapPin, Phone, Calendar, ArrowRight, ArrowLeft, Check, Thermometer } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { groupBookingService } from '@/services/groupBookingService';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import CityAutocomplete from './CityAutocomplete';

interface BookWithExpertProps {
  triggerClassName?: string;
}

interface RoomDetails {
  adults: number;
  kids: number;
  kidAges: number[];
}

const destinations = [
  { name: 'Goa', country: 'India', image: '🏖️' },
  { name: 'Bali', country: 'Indonesia', image: '🌺' },
  { name: 'Thailand', country: 'Thailand', image: '🏝️' },
  { name: 'Singapore', country: 'Singapore', image: '🏙️' },
  { name: 'Dubai', country: 'UAE', image: '🏗️' },
  { name: 'Maldives', country: 'Maldives', image: '🏊' },
  { name: 'Kerala', country: 'India', image: '🚤' },
  { name: 'Rajasthan', country: 'India', image: '🏰' },
];

const months = [
  { name: 'January', temp: '15-25°C', season: 'Winter' },
  { name: 'February', temp: '18-28°C', season: 'Winter' },
  { name: 'March', temp: '22-32°C', season: 'Spring' },
  { name: 'April', temp: '25-35°C', season: 'Spring' },
  { name: 'May', temp: '28-38°C', season: 'Summer' },
  { name: 'June', temp: '26-36°C', season: 'Summer' },
  { name: 'July', temp: '24-34°C', season: 'Monsoon' },
  { name: 'August', temp: '24-34°C', season: 'Monsoon' },
  { name: 'September', temp: '24-34°C', season: 'Monsoon' },
  { name: 'October', temp: '22-32°C', season: 'Autumn' },
  { name: 'November', temp: '18-28°C', season: 'Autumn' },
  { name: 'December', temp: '15-25°C', season: 'Winter' },
];

const popularDepartureCities = [
  'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow'
];

const BookWithExpert = ({ triggerClassName }: BookWithExpertProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    destination: '',
    travelMonth: '',
    travelDate: null as Date | null,
    departureCity: '',
    duration: '',
    travelWith: '',
    numberOfRooms: 1,
    rooms: [{ adults: 2, kids: 0, kidAges: [] }] as RoomDetails[],
    name: '',
    email: '',
    phone: '',
    agreeToTerms: false,
  });

  const totalSteps = 9;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const validateGroupComposition = () => {
    const errors: string[] = [];
    const travelWith = formData.travelWith;

    switch (travelWith) {
      case 'solo':
        if (formData.numberOfRooms !== 1) {
          errors.push('Solo travelers must have exactly 1 room.');
        }
        if (formData.rooms[0]?.adults !== 1) {
          errors.push('Solo travelers must have exactly 1 adult.');
        }
        if (formData.rooms[0]?.kids > 0) {
          errors.push('Solo travelers cannot have children.');
        }
        break;

      case 'couple':
        if (formData.numberOfRooms !== 1) {
          errors.push('Couples must have exactly 1 room.');
        }
        if (formData.rooms[0]?.adults !== 2) {
          errors.push('Couples must have exactly 2 adults.');
        }
        if (formData.rooms[0]?.kids > 0) {
          errors.push('Couples cannot have children in this booking type.');
        }
        break;

      case 'family':
        // Validate each room occupancy
        const hasInvalidOccupancy = formData.rooms.some(room => room.adults + room.kids > 3);
        if (hasInvalidOccupancy) {
          errors.push('Maximum 3 occupants per room allowed.');
        }
        // Validate children ages
        const hasInvalidAge = formData.rooms.some(room => 
          room.kidAges.some((age: number) => age >= 10)
        );
        if (hasInvalidAge) {
          errors.push('Children must be under 10 years old for family bookings.');
        }
        break;

      case 'friends':
        // Validate room occupancy
        const hasInvalidFriendsOccupancy = formData.rooms.some(room => room.adults + room.kids > 3);
        if (hasInvalidFriendsOccupancy) {
          errors.push('Maximum 3 occupants per room allowed.');
        }
        break;
    }

    setValidationErrors(errors);
    return errors.length === 0;
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Auto-adjust for solo and couple
    if (field === 'travelWith') {
      if (value === 'solo') {
        setFormData(prev => ({
          ...prev,
          [field]: value,
          numberOfRooms: 1,
          rooms: [{ adults: 1, kids: 0, kidAges: [] }]
        }));
      } else if (value === 'couple') {
        setFormData(prev => ({
          ...prev,
          [field]: value,
          numberOfRooms: 1,
          rooms: [{ adults: 2, kids: 0, kidAges: [] }]
        }));
      }
    }
  };

  const handleRoomChange = (roomIndex: number, field: string, value: any) => {
    const travelWith = formData.travelWith;
    
    // Prevent changes for solo and couple
    if ((travelWith === 'solo' || travelWith === 'couple') && (field === 'adults' || field === 'kids')) {
      return;
    }

    setFormData(prev => ({
      ...prev,
      rooms: prev.rooms.map((room, index) => 
        index === roomIndex ? { ...room, [field]: value } : room
      )
    }));
  };

  const addRoom = () => {
    const travelWith = formData.travelWith;
    if (travelWith === 'solo' || travelWith === 'couple') return;
    
    setFormData(prev => ({
      ...prev,
      numberOfRooms: prev.numberOfRooms + 1,
      rooms: [...prev.rooms, { adults: 2, kids: 0, kidAges: [] }]
    }));
  };

  const removeRoom = (roomIndex: number) => {
    const travelWith = formData.travelWith;
    if (travelWith === 'solo' || travelWith === 'couple') return;
    
    if (formData.numberOfRooms > 1) {
      setFormData(prev => ({
        ...prev,
        numberOfRooms: prev.numberOfRooms - 1,
        rooms: prev.rooms.filter((_, index) => index !== roomIndex)
      }));
    }
  };

  const handleSubmit = async () => {
    console.log('Starting BookWithExpert submission process...');
    setIsSubmitting(true);
    
    try {
      // Validate required fields before submission
      const requiredFields = ['destination', 'name', 'email'];
      const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData]);
      
      if (missingFields.length > 0) {
        console.error('Missing required fields:', missingFields);
        throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
      }

      // Calculate total people and children
      const totalAdults = formData.rooms.reduce((sum, room) => sum + room.adults, 0);
      const totalChildren = formData.rooms.reduce((sum, room) => sum + room.kids, 0);
      const totalPeople = totalAdults + totalChildren;

      // Map the travel type to group type
      const getGroupType = (travelWith: string) => {
        switch (travelWith) {
          case 'solo': return 'individual';
          case 'couple': return 'couple';
          case 'family': return 'family';
          case 'friends': return 'friends';
          default: return 'individual';
        }
      };

      // Prepare booking data with proper type conversion and mapping
      const bookingData = {
        destination: formData.destination.trim(),
        preferred_month: formData.travelMonth || null,
        travel_date: formData.travelDate ? format(formData.travelDate, 'yyyy-MM-dd') : null,
        city_of_origin: formData.departureCity || null,
        travel_duration: formData.duration || null,
        group_type: getGroupType(formData.travelWith),
        num_people: totalPeople,
        num_rooms: formData.numberOfRooms,
        num_adults: totalAdults,
        num_children: totalChildren,
        full_name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone ? formData.phone.trim() : null
      };

      console.log('Submitting BookWithExpert booking data:', bookingData);

      const result = await groupBookingService.createGroupBooking(bookingData);
      console.log('BookWithExpert booking submitted successfully:', result);
      
      toast({
        title: "🎉 Expert Booking Request Submitted Successfully!",
        description: "We've received your request. Our travel expert will contact you within 2 hours to create your customized itinerary.",
      });

      // Move to confirmation step
      setCurrentStep(totalSteps);

    } catch (error) {
      console.error('Detailed error submitting BookWithExpert booking:', error);
      
      // More detailed error messaging
      let errorMessage = "There was an error submitting your booking request. Please try again.";
      
      if (error && typeof error === 'object') {
        const errorObj = error as any;
        console.log('Error details:', {
          message: errorObj.message,
          code: errorObj.code,
          details: errorObj.details,
          hint: errorObj.hint
        });
        
        if (errorObj.code === '23505') {
          errorMessage = "A booking with these details already exists. Please modify your request.";
        } else if (errorObj.code === '42501') {
          errorMessage = "Permission denied. Please try again or contact support.";
        } else if (errorObj.message?.includes('network')) {
          errorMessage = "Network error. Please check your internet connection and try again.";
        } else if (errorObj.message?.includes('validation')) {
          errorMessage = "Please check all required fields are filled correctly.";
        } else if (errorObj.message) {
          errorMessage = `Error: ${errorObj.message}`;
        }
      }
      
      toast({
        title: "❌ Submission Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setCurrentStep(1);
    setFormData({
      destination: '',
      travelMonth: '',
      travelDate: null,
      departureCity: '',
      duration: '',
      travelWith: '',
      numberOfRooms: 1,
      rooms: [{ adults: 2, kids: 0, kidAges: [] }],
      name: '',
      email: '',
      phone: '',
      agreeToTerms: false,
    });
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return 'Welcome & Inspiration';
      case 2: return 'Personalized Assistance';
      case 3: return 'Select Destination';
      case 4: return 'Travel Month';
      case 5: return 'Travel Date';
      case 6: return 'Trip Details';
      case 7: return 'Group Composition';
      case 8: return 'Your Details';
      case 9: return 'Confirmation';
      default: return '';
    }
  };

  const renderProgressBar = () => {
    if (currentStep <= 2 || currentStep === totalSteps) return null;
    
    const progress = ((currentStep - 2) / (totalSteps - 3)) * 100;
    
    return (
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>Step {currentStep - 2} of {totalSteps - 3}</span>
          <span>{getStepTitle()}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-zonekart-blue h-2 rounded-full transition-all duration-300" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    );
  };

  // Calculate the default month for the calendar based on selected month
  const getCalendarDefaultMonth = () => {
    if (!formData.travelMonth) return new Date();
    
    const currentYear = new Date().getFullYear();
    const monthIndex = months.findIndex(m => m.name === formData.travelMonth);
    
    if (monthIndex === -1) return new Date();
    
    // Calculate the year based on current month and selected month
    const currentMonth = new Date().getMonth();
    const selectedYear = monthIndex < currentMonth ? currentYear + 1 : currentYear;
    
    return new Date(selectedYear, monthIndex, 1);
  };

  const shouldShowRoomManagement = () => {
    return formData.travelWith === 'family' || formData.travelWith === 'friends';
  };

  const isRoomFieldDisabled = (field: string) => {
    return formData.travelWith === 'solo' || formData.travelWith === 'couple';
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="text-center space-y-6">
            <div className="text-6xl mb-4">✈️</div>
            <h3 className="text-2xl font-bold text-zonekart-blue">Need help planning the perfect trip?</h3>
            <p className="text-lg text-gray-600">
              Let our travel experts craft a personalized holiday just for you!
            </p>
            <Button 
              onClick={handleNext}
              className="w-full bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral text-white text-lg py-3"
            >
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        );

      case 2:
        return (
          <div className="text-center space-y-6">
            <div className="text-6xl mb-4">🧑‍💼</div>
            <h3 className="text-2xl font-bold text-zonekart-blue">Book with an Expert for a Hassle-Free Experience!</h3>
            <p className="text-gray-600 leading-relaxed">
              Share your travel dreams and preferences—our experts will handle every detail, 
              from flights and hotels to unique local experiences.
            </p>
            <p className="text-lg font-medium text-zonekart-coral">
              Tell us what you're looking for, and we'll do the rest!
            </p>
            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleBack} className="flex-1">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button onClick={handleNext} className="flex-1 bg-zonekart-blue hover:bg-zonekart-dark-blue">
                Continue <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            {renderProgressBar()}
            <div className="text-center">
              <h3 className="text-2xl font-bold text-zonekart-blue mb-2">Select Your Destination</h3>
              <p className="text-gray-600">Where would you like to go?</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {destinations.map((dest) => (
                <Button
                  key={dest.name}
                  variant={formData.destination === dest.name ? "default" : "outline"}
                  className={cn(
                    "p-4 h-auto flex flex-col items-center space-y-2",
                    formData.destination === dest.name && "bg-zonekart-blue"
                  )}
                  onClick={() => handleInputChange('destination', dest.name)}
                >
                  <span className="text-2xl">{dest.image}</span>
                  <div className="text-center">
                    <div className="font-semibold">{dest.name}</div>
                    <div className="text-xs text-gray-500">{dest.country}</div>
                  </div>
                </Button>
              ))}
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleBack} className="flex-1">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button 
                onClick={handleNext} 
                className="flex-1 bg-zonekart-blue hover:bg-zonekart-dark-blue"
                disabled={!formData.destination}
              >
                Continue <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            {renderProgressBar()}
            <div className="text-center">
              <h3 className="text-2xl font-bold text-zonekart-blue mb-2">Select Travel Month</h3>
              <p className="text-gray-600">When do you want to travel to {formData.destination}?</p>
            </div>
            
            <div className="grid grid-cols-1 gap-3 max-h-80 overflow-y-auto">
              {months.map((month) => (
                <Button
                  key={month.name}
                  variant={formData.travelMonth === month.name ? "default" : "outline"}
                  className={cn(
                    "p-4 h-auto justify-between",
                    formData.travelMonth === month.name && "bg-zonekart-blue"
                  )}
                  onClick={() => handleInputChange('travelMonth', month.name)}
                >
                  <div className="flex items-center space-x-3">
                    <span className="font-semibold">{month.name}</span>
                    <span className="text-sm text-gray-500">{month.season}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Thermometer className="h-4 w-4" />
                    <span className="text-sm">{month.temp}</span>
                  </div>
                </Button>
              ))}
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleBack} className="flex-1">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button 
                onClick={handleNext} 
                className="flex-1 bg-zonekart-blue hover:bg-zonekart-dark-blue"
                disabled={!formData.travelMonth}
              >
                Continue <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            {renderProgressBar()}
            <div className="text-center">
              <h3 className="text-2xl font-bold text-zonekart-blue mb-2">Select Travel Date</h3>
              <p className="text-gray-600">Choose your preferred travel date in {formData.travelMonth}</p>
            </div>
            
            <div className="flex justify-center">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !formData.travelDate && "text-muted-foreground"
                    )}
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    {formData.travelDate ? format(formData.travelDate, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarComponent
                    mode="single"
                    selected={formData.travelDate}
                    onSelect={(date) => handleInputChange('travelDate', date)}
                    disabled={(date) => date < new Date()}
                    defaultMonth={getCalendarDefaultMonth()}
                    initialFocus
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleBack} className="flex-1">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button 
                onClick={handleNext} 
                className="flex-1 bg-zonekart-blue hover:bg-zonekart-dark-blue"
                disabled={!formData.travelDate}
              >
                Continue <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            {renderProgressBar()}
            <div className="text-center">
              <h3 className="text-2xl font-bold text-zonekart-blue mb-2">Trip Details</h3>
              <p className="text-gray-600">Tell us about your travel preferences</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-3">Departing From</label>
                
                {/* Popular Cities Grid */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-4">
                  {popularDepartureCities.map((city) => (
                    <Button
                      key={city}
                      variant={formData.departureCity === city ? "default" : "outline"}
                      size="sm"
                      className={cn(
                        "text-xs py-2 px-3",
                        formData.departureCity === city && "bg-zonekart-blue text-white"
                      )}
                      onClick={() => handleInputChange('departureCity', city)}
                    >
                      {city}
                    </Button>
                  ))}
                </div>

                {/* Autocomplete Search */}
                <CityAutocomplete
                  value={formData.departureCity}
                  onChange={(value) => handleInputChange('departureCity', value)}
                  placeholder="Or search for other Indian cities..."
                  label=""
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Duration of Holiday</label>
                <Select onValueChange={(value) => handleInputChange('duration', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2-4-nights">2-4 Nights</SelectItem>
                    <SelectItem value="4-6-nights">4-6 Nights</SelectItem>
                    <SelectItem value="6-8-nights">6-8 Nights</SelectItem>
                    <SelectItem value="8-10-nights">8-10 Nights</SelectItem>
                    <SelectItem value="10+-nights">10+ Nights</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Who Are You Travelling With?</label>
                <Select onValueChange={(value) => handleInputChange('travelWith', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select travel companions" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="solo">Solo</SelectItem>
                    <SelectItem value="couple">Couple</SelectItem>
                    <SelectItem value="family">Family</SelectItem>
                    <SelectItem value="friends">Friends</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleBack} className="flex-1">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button 
                onClick={() => {
                  if (formData.travelWith === 'family' || formData.travelWith === 'friends') {
                    handleNext();
                  } else {
                    setCurrentStep(8); // Skip group composition
                  }
                }} 
                className="flex-1 bg-zonekart-blue hover:bg-zonekart-dark-blue"
                disabled={!formData.departureCity || !formData.duration || !formData.travelWith}
              >
                Continue <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        );

      case 7:
        return (
          <div className="space-y-6">
            {renderProgressBar()}
            <div className="text-center">
              <h3 className="text-2xl font-bold text-zonekart-blue mb-2">Group Composition</h3>
              <p className="text-gray-600">Tell us about your group</p>
              {formData.travelWith && (
                <p className="text-sm text-zonekart-blue font-medium mt-2">
                  Travel Type: {formData.travelWith === 'solo' ? 'Solo Traveler' : 
                              formData.travelWith === 'couple' ? 'Couple' :
                              formData.travelWith === 'family' ? 'Family with Kids' : 'Friends Group'}
                </p>
              )}
            </div>

            {/* Validation Errors */}
            {validationErrors.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start space-x-2">
                  <div className="text-red-500">⚠️</div>
                  <div>
                    <h4 className="font-medium text-red-800 mb-2">Please fix the following issues:</h4>
                    <ul className="text-sm text-red-700 space-y-1">
                      {validationErrors.map((error, index) => (
                        <li key={index}>• {error}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
            
            <div className="space-y-4">
              {shouldShowRoomManagement() && (
                <div className="flex items-center justify-between">
                  <span className="font-medium">Number of Rooms</span>
                  <div className="flex items-center space-x-3">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => removeRoom(formData.numberOfRooms - 1)}
                      disabled={formData.numberOfRooms <= 1}
                    >
                      -
                    </Button>
                    <span>{formData.numberOfRooms}</span>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={addRoom}
                      disabled={formData.numberOfRooms >= 4}
                    >
                      +
                    </Button>
                  </div>
                </div>
              )}

              {!shouldShowRoomManagement() && (
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl mb-2">👤</div>
                  <h4 className="font-semibold">
                    {formData.travelWith === 'solo' ? '1 Room, 1 Adult' : '1 Room, 2 Adults'}
                  </h4>
                  <p className="text-sm text-gray-600">Fixed for {formData.travelWith} bookings</p>
                </div>
              )}

              {formData.rooms.map((room, roomIndex) => (
                <div key={roomIndex} className="border rounded-lg p-4 space-y-3">
                  <h4 className="font-semibold">Room {roomIndex + 1}</h4>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Adults</label>
                      <Select 
                        value={room.adults.toString()} 
                        onValueChange={(value) => handleRoomChange(roomIndex, 'adults', parseInt(value))}
                        disabled={isRoomFieldDisabled('adults')}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4].map(num => (
                            <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Kids {formData.travelWith === 'family' ? '(under 10)' : ''}
                      </label>
                      <Select 
                        value={room.kids.toString()} 
                        onValueChange={(value) => {
                          const kids = parseInt(value);
                          handleRoomChange(roomIndex, 'kids', kids);
                          handleRoomChange(roomIndex, 'kidAges', Array(kids).fill(5));
                        }}
                        disabled={isRoomFieldDisabled('kids') || formData.travelWith === 'friends'}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[0, 1, 2, 3].map(num => (
                            <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {room.kids > 0 && formData.travelWith === 'family' && (
                    <div>
                      <label className="block text-sm font-medium mb-2">Kids Ages (must be under 10)</label>
                      <div className="grid grid-cols-3 gap-2">
                        {Array(room.kids).fill(0).map((_, kidIndex) => (
                          <Select 
                            key={kidIndex}
                            value={room.kidAges[kidIndex]?.toString() || "5"}
                            onValueChange={(value) => {
                              const newAges = [...room.kidAges];
                              newAges[kidIndex] = parseInt(value);
                              handleRoomChange(roomIndex, 'kidAges', newAges);
                            }}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Age" />
                            </SelectTrigger>
                            <SelectContent>
                              {Array.from({length: 10}, (_, i) => (
                                <SelectItem key={i} value={i.toString()}>{i} years</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Room occupancy warning */}
                  {room.adults + room.kids > 3 && (
                    <p className="text-sm text-red-600">⚠️ Maximum 3 occupants per room</p>
                  )}
                </div>
              ))}
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleBack} className="flex-1">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button 
                onClick={() => {
                  if (validateGroupComposition()) {
                    handleNext();
                  }
                }} 
                className="flex-1 bg-zonekart-blue hover:bg-zonekart-dark-blue"
                disabled={validationErrors.length > 0}
              >
                Continue <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        );

      case 8:
        return (
          <div className="space-y-6">
            {renderProgressBar()}
            <div className="text-center">
              <h3 className="text-2xl font-bold text-zonekart-blue mb-2">Your Details</h3>
              <p className="text-gray-600">Almost done! We need your contact information</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name *</label>
                <Input
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email ID *</label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Phone Number (10 digits) *</label>
                <Input
                  placeholder="Enter 10-digit phone number"
                  value={formData.phone}
                  maxLength={10}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '').slice(0, 10);
                    handleInputChange('phone', value);
                  }}
                />
                {formData.phone && formData.phone.length !== 10 && (
                  <p className="text-sm text-red-600 mt-1">Phone number must be exactly 10 digits</p>
                )}
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="terms"
                  checked={formData.agreeToTerms}
                  onChange={(e) => handleInputChange('agreeToTerms', e.target.checked)}
                  className="rounded"
                />
                <label htmlFor="terms" className="text-sm">
                  I agree to the Terms of Service and Privacy Policy
                </label>
              </div>
            </div>

            {/* Why Book with Expert Section */}
            <div className="bg-gradient-to-r from-zonekart-blue/5 to-zonekart-teal/5 p-4 rounded-lg">
              <div className="text-center mb-3">
                <div className="text-2xl mb-2">🌟</div>
                <h4 className="font-bold text-zonekart-blue">Why Book with a Zonekart Expert?</h4>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-zonekart-teal" />
                  <span>100% customized trips</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-zonekart-teal" />
                  <span>Best deals & savings</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-zonekart-teal" />
                  <span>24/7 support</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-zonekart-teal" />
                  <span>Local insider tips</span>
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleBack} className="flex-1">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button 
                onClick={handleSubmit} 
                className="flex-1 bg-gradient-to-r from-zonekart-coral to-zonekart-sunset hover:from-zonekart-sunset hover:to-zonekart-coral"
                disabled={!formData.name || !formData.email || !formData.phone || !formData.agreeToTerms || isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Request'} <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <p className="text-center text-sm text-gray-500">
              No hidden fees. No obligation to book. Just expert advice!
            </p>
          </div>
        );

      case 9:
        return (
          <div className="text-center space-y-6">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold text-zonekart-blue">Thank you for choosing our expert service!</h3>
            <p className="text-lg text-gray-600">
              Your booking request has been saved successfully. Our travel expert will contact you soon to create your dream trip. 
              Sit back and relax—your holiday is in expert hands.
            </p>
            
            <div className="bg-zonekart-blue/5 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Need immediate assistance?</p>
              <a 
                href="tel:+919966865599" 
                className="inline-flex items-center space-x-2 bg-zonekart-blue text-white px-4 py-2 rounded-lg hover:bg-zonekart-dark-blue transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>Call +91 9966865599</span>
              </a>
            </div>

            <Button 
              onClick={() => {
                resetForm();
                setIsOpen(false);
              }}
              className="w-full bg-zonekart-coral hover:bg-zonekart-coral/90"
            >
              Close
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  React.useEffect(() => {
    if (currentStep === 7) {
      validateGroupComposition();
    }
  }, [formData.rooms, formData.numberOfRooms, formData.travelWith, currentStep]);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      setIsOpen(open);
      if (!open) resetForm();
    }}>
      <DialogTrigger asChild>
        <Button className={triggerClassName}>
          <MapPin className="mr-2 h-4 w-4" /> 
          Book with Expert
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader className="sr-only">
          <DialogTitle>Book with Expert</DialogTitle>
          <DialogDescription>Plan your perfect trip with our travel experts</DialogDescription>
        </DialogHeader>
        
        <div className="py-4">
          {renderStep()}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BookWithExpert;
