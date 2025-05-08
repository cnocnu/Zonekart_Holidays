
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { Upload } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { uploadCustomerTravelImage } from '@/services/customerTravelImagesService';

// Define the form schema with Zod
const formSchema = z.object({
  imageFile: z.instanceof(File, { message: 'Image file is required' }),
  country: z.string().min(1, 'Country is required'),
  numberOfPeople: z.number().int().positive('Number of people must be positive'),
  daysAgo: z.number().int().min(0, 'Days ago must be non-negative'),
});

type FormValues = z.infer<typeof formSchema>;

interface CustomerTravelImageFormProps {
  onSuccess: () => void;
}

const CustomerTravelImageForm: React.FC<CustomerTravelImageFormProps> = ({ onSuccess }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      country: '',
      numberOfPeople: 1,
      daysAgo: 0,
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Set the file in the form
      form.setValue('imageFile', file);
      
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    try {
      console.log('Submitting form data:', data);
      // Make sure all required fields are present before submitting
      if (!data.imageFile || !data.country || !data.numberOfPeople) {
        throw new Error('Missing required fields');
      }
      
      // Since FormValues now exactly matches CreateCustomerTravelImageDto (non-optional fields)
      await uploadCustomerTravelImage({
        imageFile: data.imageFile,
        country: data.country,
        numberOfPeople: data.numberOfPeople,
        daysAgo: data.daysAgo
      });
      
      toast.success('Travel image uploaded successfully');
      
      // Reset form and preview
      form.reset();
      setImagePreview(null);
      
      // Notify parent component
      onSuccess();
    } catch (error) {
      console.error('Error uploading image:', error);
      toast.error('Failed to upload image');
    } finally {
      setIsLoading(false);
    }
  };

  // Calculate the travel date based on days ago for preview
  const calculateTravelDate = (daysAgo: number) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {/* Image Upload */}
        <FormItem>
          <FormLabel>Customer Image</FormLabel>
          <FormControl>
            <div className="flex flex-col items-center">
              {imagePreview ? (
                <div className="relative w-full h-48 mb-4">
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="w-full h-full object-cover rounded-md"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    className="absolute top-2 right-2"
                    onClick={() => {
                      setImagePreview(null);
                      form.setValue('imageFile', undefined as unknown as File);
                      form.setError('imageFile', { 
                        type: 'manual', 
                        message: 'Image file is required' 
                      });
                    }}
                  >
                    Remove
                  </Button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-md cursor-pointer bg-gray-50 hover:bg-gray-100">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="h-8 w-8 text-gray-400" />
                    <p className="mt-2 text-sm text-gray-500">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-gray-500">
                      PNG, JPG (MAX. 5MB)
                    </p>
                  </div>
                  <Input 
                    id="imageFile" 
                    type="file" 
                    accept="image/png, image/jpeg" 
                    className="hidden" 
                    onChange={handleImageChange} 
                  />
                </label>
              )}
            </div>
          </FormControl>
          {form.formState.errors.imageFile && (
            <FormMessage>{form.formState.errors.imageFile.message}</FormMessage>
          )}
        </FormItem>

        {/* Country */}
        <FormField
          control={form.control}
          name="country"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Country Visited</FormLabel>
              <FormControl>
                <Input {...field} placeholder="e.g., Thailand" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Number of People */}
        <FormField
          control={form.control}
          name="numberOfPeople"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Number of People</FormLabel>
              <FormControl>
                <Input 
                  type="number" 
                  min="1"
                  {...field} 
                  onChange={e => field.onChange(parseInt(e.target.value) || 1)}
                  value={field.value}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Days Ago */}
        <FormField
          control={form.control}
          name="daysAgo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Days Ago</FormLabel>
              <FormControl>
                <Input 
                  type="number" 
                  min="0"
                  {...field} 
                  onChange={e => field.onChange(parseInt(e.target.value) || 0)}
                  value={field.value}
                />
              </FormControl>
              <FormMessage />
              <p className="text-sm text-muted-foreground">
                Travel date: {calculateTravelDate(field.value || 0)}
              </p>
            </FormItem>
          )}
        />

        {/* Submit Button */}
        <Button 
          type="submit" 
          className="w-full bg-zonekart-blue" 
          disabled={isLoading}
        >
          {isLoading ? 'Uploading...' : 'Upload Travel Image'}
        </Button>
      </form>
    </Form>
  );
};

export default CustomerTravelImageForm;
