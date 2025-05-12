
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { Plus, Trash, Upload, IndianRupee } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { createCountryPackage, CreateCountryPackageDto } from '@/services/countryPackageService';

// Define the form schema with Zod
const formSchema = z.object({
  name: z.string().min(2, 'Country name must be at least 2 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  inclusions: z.array(z.string().min(1, 'Inclusion cannot be empty')),
  price: z.number().positive('Price must be greater than 0'),
  imageFile: z.instanceof(File, { message: 'Image is required' }),
});

type FormValues = z.infer<typeof formSchema>;

interface CountryPackageFormProps {
  onSuccess: () => void;
}

const CountryPackageForm: React.FC<CountryPackageFormProps> = ({ onSuccess }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      description: '',
      inclusions: [''],
      price: 0,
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

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    
    try {
      const formData: CreateCountryPackageDto = {
        name: values.name,
        description: values.description,
        inclusions: values.inclusions,
        price: values.price,
        imageFile: values.imageFile,
      };
      
      await createCountryPackage(formData);
      toast.success('Package created successfully');
      
      // Reset form
      form.reset();
      setImagePreview(null);
      
      // Notify parent component
      onSuccess();
    } catch (error) {
      console.error('Error:', error);
      toast.error(`Failed to create package: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Add a new inclusion field
  const addInclusion = () => {
    const inclusions = form.getValues('inclusions');
    form.setValue('inclusions', [...inclusions, '']);
  };

  // Remove an inclusion field
  const removeInclusion = (index: number) => {
    const inclusions = form.getValues('inclusions');
    if (inclusions.length <= 1) return;
    
    const newInclusions = inclusions.filter((_, i) => i !== index);
    form.setValue('inclusions', newInclusions);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {/* Country Name */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Country Name</FormLabel>
              <FormControl>
                <Input {...field} placeholder="e.g., Thailand" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Description */}
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea 
                  {...field} 
                  placeholder="Enter a detailed description of the package..." 
                  className="min-h-[100px]"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Inclusions */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <FormLabel className="text-md">Inclusions</FormLabel>
            <Button 
              type="button" 
              variant="outline" 
              size="sm"
              onClick={addInclusion}
              className="h-8 px-2 text-xs"
            >
              <Plus className="h-3.5 w-3.5 mr-1" /> Add
            </Button>
          </div>
          
          {form.watch('inclusions').map((_, index) => (
            <FormField
              key={index}
              control={form.control}
              name={`inclusions.${index}`}
              render={({ field }) => (
                <FormItem className="mb-2">
                  <div className="flex items-center space-x-2">
                    <FormControl>
                      <Input {...field} placeholder="e.g., Airport transfer" />
                    </FormControl>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeInclusion(index)}
                      disabled={form.watch('inclusions').length <= 1}
                      className="h-8 w-8 p-0 text-red-500"
                    >
                      <Trash className="h-4 w-4" />
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
        </div>

        {/* Price - Updated to INR with free text input */}
        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Price (INR)</FormLabel>
              <FormControl>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <IndianRupee className="h-4 w-4 text-gray-500" />
                  </div>
                  <Input 
                    type="text"
                    inputMode="numeric"
                    {...field} 
                    onChange={(e) => {
                      const value = e.target.value.trim();
                      if (value === '' || /^\d+(\.\d*)?$/.test(value)) {
                        field.onChange(value === '' ? 0 : parseFloat(value));
                      }
                    }}
                    value={field.value === 0 ? '' : field.value}
                    className="pl-8"
                    placeholder="Enter price in INR"
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Image Upload */}
        <FormItem>
          <FormLabel>Country Image</FormLabel>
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
                      form.setValue('imageFile', undefined as any);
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
                      PNG, JPG, WebP (MAX. 5MB)
                    </p>
                  </div>
                  <Input 
                    id="imageFile" 
                    type="file" 
                    accept="image/*" 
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

        {/* Submit Button */}
        <Button 
          type="submit" 
          className="w-full" 
          disabled={isLoading}
        >
          {isLoading ? 'Creating...' : 'Create Package'}
        </Button>
      </form>
    </Form>
  );
};

export default CountryPackageForm;
