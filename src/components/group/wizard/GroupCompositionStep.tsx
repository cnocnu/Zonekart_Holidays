
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Users, Plus, Minus, Baby } from "lucide-react";

interface GroupCompositionStepProps {
  formData: any;
  updateFormData: (field: string, value: any) => void;
}

const GroupCompositionStep = ({ formData, updateFormData }: GroupCompositionStepProps) => {
  const updateCount = (field: string, delta: number) => {
    const currentValue = formData[field] || 0;
    const newValue = Math.max(0, currentValue + delta);
    updateFormData(field, newValue);
  };

  const updateChildAge = (index: number, age: number) => {
    const ages = [...(formData.childrenAges || [])];
    ages[index] = age;
    updateFormData('childrenAges', ages);
  };

  const addChildAge = () => {
    const ages = [...(formData.childrenAges || [])];
    ages.push(5);
    updateFormData('childrenAges', ages);
  };

  const removeChildAge = (index: number) => {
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

  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-4">How many people are traveling?</h2>
        <p className="text-gray-600">Tell us about your group size and room requirements</p>
      </div>

      <div className="space-y-6">
        {/* Room Count */}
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
                  disabled={formData.rooms <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-xl font-semibold w-12 text-center">{formData.rooms || 1}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateCount('rooms', 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Adults Count */}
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
                  disabled={formData.adults <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-xl font-semibold w-12 text-center">{formData.adults || 2}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateCount('adults', 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Children Count */}
        <Card className="border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <Baby className="h-6 w-6 text-zonekart-blue mr-3" />
                <div>
                  <Label className="text-lg font-semibold">Children</Label>
                  <p className="text-sm text-gray-600">Age 2-11 years</p>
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
            
            {formData.childrenAges?.length > 0 && (
              <div className="space-y-3">
                <Label className="text-sm font-medium">Children's Ages:</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {formData.childrenAges.map((age: number, index: number) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Label className="text-sm">Child {index + 1}:</Label>
                      <Input
                        type="number"
                        min="2"
                        max="11"
                        value={age}
                        onChange={(e) => updateChildAge(index, parseInt(e.target.value) || 2)}
                        className="w-20"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Summary */}
        {(formData.rooms > 0 || formData.adults > 0) && (
          <Card className="bg-zonekart-blue/5 border-zonekart-blue/20">
            <CardContent className="p-6">
              <h4 className="font-semibold text-zonekart-blue mb-2">Group Summary:</h4>
              <div className="text-sm space-y-1">
                <p><strong>Rooms:</strong> {formData.rooms || 1}</p>
                <p><strong>Adults:</strong> {formData.adults || 2}</p>
                {formData.children > 0 && (
                  <p><strong>Children:</strong> {formData.children} (Ages: {formData.childrenAges?.join(', ')})</p>
                )}
                <p className="text-zonekart-blue font-medium mt-2">
                  Total Travelers: {(formData.adults || 2) + (formData.children || 0)}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default GroupCompositionStep;
