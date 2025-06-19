import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Users, Plus, Minus, Baby, AlertCircle } from "lucide-react";

interface GroupCompositionStepProps {
  formData: any;
  updateFormData: (field: string, value: any) => void;
  updateValidationErrors?: (errors: string[]) => void;
}

const GroupCompositionStep = ({ formData, updateFormData, updateValidationErrors }: GroupCompositionStepProps) => {
  const [validationErrors, setValidationErrors] = React.useState<string[]>([]);

  const validateGroupComposition = () => {
    const errors: string[] = [];
    const groupType = formData.groupType;

    switch (groupType) {
      case 'solo':
        if (formData.rooms !== 1) {
          errors.push('Solo travelers must have exactly 1 room.');
        }
        if (formData.adults !== 1) {
          errors.push('Solo travelers must have exactly 1 adult.');
        }
        if (formData.children > 0) {
          errors.push('Solo travelers cannot have children.');
        }
        break;

      case 'couple':
        if (formData.rooms !== 1) {
          errors.push('Couples must have exactly 1 room.');
        }
        if (formData.adults !== 2) {
          errors.push('Couples must have exactly 2 adults.');
        }
        if (formData.children > 0) {
          errors.push('Couples cannot have children in this booking type.');
        }
        break;

      case 'family':
        // Validate each room occupancy
        if (formData.adults + formData.children > formData.rooms * 3) {
          errors.push('Maximum 3 occupants per room allowed.');
        }
        // Validate children ages
        if (formData.childrenAges && formData.childrenAges.some((age: number) => age >= 10)) {
          errors.push('Children must be under 10 years old for family bookings.');
        }
        break;

      case 'friends':
        // Validate room occupancy
        if (formData.adults + formData.children > formData.rooms * 3) {
          errors.push('Maximum 3 occupants per room allowed.');
        }
        break;
    }

    setValidationErrors(errors);
    
    // Update parent component with validation errors
    if (updateValidationErrors) {
      updateValidationErrors(errors);
    }
    
    return errors.length === 0;
  };

  React.useEffect(() => {
    validateGroupComposition();
  }, [formData.rooms, formData.adults, formData.children, formData.childrenAges, formData.groupType]);

  const updateCount = (field: string, delta: number) => {
    const groupType = formData.groupType;
    
    // Prevent changes for solo and couple
    if ((groupType === 'solo' || groupType === 'couple') && (field === 'rooms' || field === 'adults')) {
      return;
    }
    
    if ((groupType === 'solo' || groupType === 'couple') && field === 'children') {
      return;
    }

    const currentValue = formData[field] || 0;
    const newValue = Math.max(0, currentValue + delta);
    
    // Additional validation for minimum values
    if (field === 'rooms' && newValue < 1) return;
    if (field === 'adults' && newValue < 1) return;
    
    updateFormData(field, newValue);
  };

  const updateChildAge = (index: number, age: number) => {
    const ages = [...(formData.childrenAges || [])];
    ages[index] = age;
    updateFormData('childrenAges', ages);
  };

  const addChildAge = () => {
    const groupType = formData.groupType;
    if (groupType === 'solo' || groupType === 'couple') return;

    const ages = [...(formData.childrenAges || [])];
    ages.push(5);
    updateFormData('childrenAges', ages);
  };

  const removeChildAge = (index: number) => {
    const groupType = formData.groupType;
    if (groupType === 'solo' || groupType === 'couple') return;

    const ages = [...(formData.childrenAges || [])];
    ages.splice(index, 1);
    updateFormData('childrenAges', ages);
    updateFormData('children', ages.length);
  };

  React.useEffect(() => {
    const childrenCount = formData.childrenAges?.length || 0;
    if (childrenCount !== formData.children) {
      updateFormData('children', childrenCount);
    }
  }, [formData.childrenAges]);

  // Auto-set values based on group type
  React.useEffect(() => {
    const groupType = formData.groupType;
    
    if (groupType === 'solo') {
      updateFormData('rooms', 1);
      updateFormData('adults', 1);
      updateFormData('children', 0);
      updateFormData('childrenAges', []);
    } else if (groupType === 'couple') {
      updateFormData('rooms', 1);
      updateFormData('adults', 2);
      updateFormData('children', 0);
      updateFormData('childrenAges', []);
    }
  }, [formData.groupType]);

  const shouldShowField = (field: string) => {
    const groupType = formData.groupType;
    
    switch (field) {
      case 'rooms':
        return groupType === 'family' || groupType === 'friends';
      case 'adults':
        return groupType === 'family' || groupType === 'friends';
      case 'children':
        return groupType === 'family';
      case 'childrenAges':
        return groupType === 'family' && formData.children > 0;
      default:
        return true;
    }
  };

  const isFieldDisabled = (field: string) => {
    const groupType = formData.groupType;
    return (groupType === 'solo' || groupType === 'couple') && (field === 'rooms' || field === 'adults' || field === 'children');
  };

  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-4">How many people are traveling?</h2>
        <p className="text-gray-600">Tell us about your group size and room requirements</p>
        {formData.groupType && (
          <p className="text-sm text-zonekart-blue font-medium mt-2">
            Group Type: {formData.groupType === 'solo' ? 'Solo Traveler' : 
                        formData.groupType === 'couple' ? 'Couple' :
                        formData.groupType === 'family' ? 'Family with Kids' : 'Friends Group'}
          </p>
        )}
      </div>

      {/* Validation Errors */}
      {validationErrors.length > 0 && (
        <Card className="border-red-200 bg-red-50 mb-6">
          <CardContent className="p-4">
            <div className="flex items-start space-x-2">
              <AlertCircle className="h-5 w-5 text-red-500 mt-0.5" />
              <div>
                <h4 className="font-medium text-red-800 mb-2">Please fix the following issues:</h4>
                <ul className="text-sm text-red-700 space-y-1">
                  {validationErrors.map((error, index) => (
                    <li key={index}>• {error}</li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-6">
        {/* Room Count */}
        {shouldShowField('rooms') && (
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Users className="h-6 w-6 text-zonekart-blue mr-3" />
                  <div>
                    <Label className="text-lg font-semibold">Number of Rooms</Label>
                    <p className="text-sm text-gray-600">How many rooms do you need?</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateCount('rooms', -1)}
                    disabled={formData.rooms <= 1 || isFieldDisabled('rooms')}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="text-xl font-semibold w-12 text-center">{formData.rooms || 1}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateCount('rooms', 1)}
                    disabled={isFieldDisabled('rooms')}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Adults Count */}
        {shouldShowField('adults') && (
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Users className="h-6 w-6 text-zonekart-blue mr-3" />
                  <div>
                    <Label className="text-lg font-semibold">Adults</Label>
                    <p className="text-sm text-gray-600">Age 12 and above</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateCount('adults', -1)}
                    disabled={formData.adults <= 1 || isFieldDisabled('adults')}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="text-xl font-semibold w-12 text-center">{formData.adults || 2}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateCount('adults', 1)}
                    disabled={isFieldDisabled('adults')}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Display fixed values for solo/couple */}
        {!shouldShowField('adults') && (
          <Card className="border-gray-200 bg-gray-50">
            <CardContent className="p-6">
              <div className="text-center">
                <Users className="h-8 w-8 text-zonekart-blue mx-auto mb-2" />
                <h3 className="font-semibold text-lg">
                  {formData.groupType === 'solo' ? '1 Room, 1 Adult' : '1 Room, 2 Adults'}
                </h3>
                <p className="text-sm text-gray-600">Fixed for {formData.groupType === 'solo' ? 'solo travelers' : 'couples'}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Children Count */}
        {shouldShowField('children') && (
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <Baby className="h-6 w-6 text-zonekart-blue mr-3" />
                  <div>
                    <Label className="text-lg font-semibold">Children</Label>
                    <p className="text-sm text-gray-600">Age 2-9 years</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      if (formData.childrenAges?.length > 0) {
                        removeChildAge(formData.childrenAges.length - 1);
                      }
                    }}
                    disabled={!formData.childrenAges?.length}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="text-xl font-semibold w-12 text-center">{formData.children || 0}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={addChildAge}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              {shouldShowField('childrenAges') && (
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Children's Ages:</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {formData.childrenAges.map((age: number, index: number) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Label className="text-sm">Child {index + 1}:</Label>
                        <Input
                          type="number"
                          min="2"
                          max="9"
                          value={age}
                          onChange={(e) => updateChildAge(index, parseInt(e.target.value) || 2)}
                          className={`w-20 ${formData.childrenAges[index] >= 10 ? 'border-red-500' : ''}`}
                        />
                      </div>
                    ))}
                  </div>
                  {formData.childrenAges && formData.childrenAges.some((age: number) => age >= 10) && (
                    <p className="text-sm text-red-600">Children must be under 10 years old</p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Summary */}
        {(formData.rooms > 0 || formData.adults > 0) && (
          <Card className="bg-zonekart-blue/5 border-zonekart-blue/20">
            <CardContent className="p-6">
              <h4 className="font-semibold text-zonekart-blue mb-2">Group Summary:</h4>
              <div className="text-sm space-y-1">
                <p><strong>Rooms:</strong> {formData.rooms || 1}</p>
                <p><strong>Adults:</strong> {formData.adults || (formData.groupType === 'solo' ? 1 : 2)}</p>
                {formData.children > 0 && shouldShowField('children') && (
                  <p><strong>Children:</strong> {formData.children} (Ages: {formData.childrenAges?.join(', ')})</p>
                )}
                <p className="text-zonekart-blue font-medium mt-2">
                  Total Travelers: {(formData.adults || (formData.groupType === 'solo' ? 1 : 2)) + (formData.children || 0)}
                </p>
                {formData.groupType === 'family' || formData.groupType === 'friends' ? (
                  <p className="text-sm text-gray-600">
                    Occupancy: {Math.ceil(((formData.adults || 2) + (formData.children || 0)) / (formData.rooms || 1))} per room 
                    (max 3 per room)
                  </p>
                ) : null}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default GroupCompositionStep;
