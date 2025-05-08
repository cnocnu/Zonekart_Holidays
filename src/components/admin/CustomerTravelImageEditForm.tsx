
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { CustomerTravelImage, UpdateCustomerTravelImageDto, updateCustomerTravelImage } from '@/services/customerTravelImagesService';

interface CustomerTravelImageEditFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  imageData: CustomerTravelImage | null;
}

const CustomerTravelImageEditForm: React.FC<CustomerTravelImageEditFormProps> = ({
  isOpen,
  onClose,
  onSuccess,
  imageData
}) => {
  const [country, setCountry] = useState('');
  const [numberOfPeople, setNumberOfPeople] = useState(1);
  const [daysAgo, setDaysAgo] = useState(0);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Calculate days ago from travel date when imageData changes
  useEffect(() => {
    if (imageData) {
      setCountry(imageData.country);
      setNumberOfPeople(imageData.number_of_people);
      setImagePreview(imageData.image_url);
      
      // Calculate days ago from travel date
      const travelDate = new Date(imageData.travel_date);
      const currentDate = new Date();
      const timeDiff = currentDate.getTime() - travelDate.getTime();
      const daysDiff = Math.round(timeDiff / (1000 * 3600 * 24));
      setDaysAgo(daysDiff >= 0 ? daysDiff : 0);
    }
  }, [imageData]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      
      // Create preview URL
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!country || numberOfPeople <= 0 || daysAgo < 0) {
      setError('Please fill in all required fields with valid values');
      return;
    }

    setIsSubmitting(true);
    setError(null);
    
    try {
      if (imageData) {
        const updateData: UpdateCustomerTravelImageDto = {
          id: imageData.id,
          country,
          numberOfPeople,
          daysAgo,
          imageFile: imageFile || undefined
        };

        await updateCustomerTravelImage(updateData);
        toast.success('Travel image updated successfully');
        onSuccess();
        onClose();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while updating the image');
      console.error('Error updating travel image:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Edit Travel Image</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          {error && (
            <div className="bg-red-50 text-red-500 p-3 rounded-md text-sm">
              {error}
            </div>
          )}
          
          <div className="space-y-2">
            <Label htmlFor="country">Country Visited</Label>
            <Input
              id="country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="e.g., Thailand"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="numberOfPeople">Number of People</Label>
            <Input
              id="numberOfPeople"
              type="number"
              min="1"
              value={numberOfPeople}
              onChange={(e) => setNumberOfPeople(parseInt(e.target.value, 10))}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="daysAgo">Days Ago</Label>
            <Input
              id="daysAgo"
              type="number"
              min="0"
              value={daysAgo}
              onChange={(e) => setDaysAgo(parseInt(e.target.value, 10))}
              required
            />
            <p className="text-xs text-muted-foreground">
              How many days ago was the travel date?
            </p>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="image">Update Image</Label>
            <Input
              id="image"
              type="file"
              accept="image/png, image/jpeg"
              onChange={handleImageChange}
            />
            <p className="text-xs text-muted-foreground">
              Leave empty to keep the existing image
            </p>
            
            {imagePreview && (
              <div className="mt-2 relative w-full h-48 rounded-md overflow-hidden bg-gray-100">
                <img 
                  src={imagePreview} 
                  alt="Travel preview" 
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CustomerTravelImageEditForm;
