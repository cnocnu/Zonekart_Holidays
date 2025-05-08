
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { X, Plus, Upload } from 'lucide-react';
import { createCountryPackage } from '@/services/countryPackageService';

// Validation schema
const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  price: z.coerce.number().positive('Price must be a positive number'),
  inclusions: z.array(z.string()).min(1, 'Add at least one inclusion'),
  imageFile: z.instanceof(File, { message: 'An image file is required' }),
});

type FormValues = z.infer<typeof formSchema>;

interface CountryPackageFormProps {
  onSuccess: () => void;
}

const CountryPackageForm = ({ onSuccess }: CountryPackageFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [newInclusion, setNewInclusion] = useState('');
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      description: '',
      price: 0,
      inclusions: [],
      imageFile: undefined,
    },
  });
  
  const inclusions = form.watch('inclusions') || [];
  
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (!file.type.includes('image/')) {
      form.setError('imageFile', { message: 'Please select an image file' });
      return;
    }
    
    form.setValue('imageFile', file);
    
    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };
  
  const addInclusion = () => {
    if (!newInclusion.trim()) return;
    form.setValue('inclusions', [...inclusions, newInclusion.trim()]);
    setNewInclusion('');
  };
  
  const removeInclusion = (index: number) => {
    const updated = [...inclusions];
    updated.splice(index, 1);
    form.setValue('inclusions', updated);
  };
  
  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    try {
      await createCountryPackage(data);
      
      // Reset form
      form.reset();
      setImagePreview(null);
      
      // Notify parent component
      onSuccess();
    } catch (error) {
      console.error('Error creating package:', error);
      if (error instanceof Error) {
        form.setError('root', { message: error.message });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Image Upload */}
        <div className="space-y-2">
          <FormLabel>Package Image</FormLabel>
          <div className="border-2 border-dashed border-gray-300 rounded-md p-4 text-center">
            {imagePreview ? (
              <div className="relative">
                <img 
                  src={imagePreview} 
                  alt="Preview" 
                  className="mx-auto max-h-60 object-contain"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    form.setValue('imageFile', undefined as any);
                    setImagePreview(null);
                  }}
                  className="mt-2"
                >
                  Change Image
                </Button>
              </div>
            ) : (
              <div>
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <div className="mt-2">
                  <label htmlFor="image-upload" className="cursor-pointer text-zonekart-blue hover:text-zonekart-dark-blue">
                    <span>Upload an image</span>
                    <input
                      id="image-upload"
                      name="imageFile"
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={handleImageChange}
                    />
                  </label>
                  <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 5MB</p>
                </div>
              </div>
            )}
            {form.formState.errors.imageFile && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.imageFile.message}</p>
            )}
          </div>
        </div>
        
        {/* Country Name */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Country Name</FormLabel>
              <FormControl>
                <Input {...field} placeholder="e.g. Bali" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {/* Package Description */}
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea 
                  {...field} 
                  placeholder="Enter package details..." 
                  rows={4} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {/* Price */}
        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Price (in INR)</FormLabel>
              <FormControl>
                <Input 
                  {...field} 
                  type="number" 
                  min={0} 
                  step={1000}
                  placeholder="e.g. 45000" 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {/* Inclusions */}
        <div className="space-y-2">
          <FormLabel>Package Inclusions</FormLabel>
          <div className="flex space-x-2">
            <Input
              value={newInclusion}
              onChange={(e) => setNewInclusion(e.target.value)}
              placeholder="e.g. Airport transfers"
              className="flex-grow"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addInclusion();
                }
              }}
            />
            <Button 
              type="button"
              onClick={addInclusion}
              variant="secondary"
            >
              <Plus size={16} className="mr-1" /> Add
            </Button>
          </div>
          
          <div className="mt-3">
            {inclusions.length > 0 ? (
              <div className="space-y-2">
                {inclusions.map((item, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-md">
                    <span>{item}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeInclusion(index)}
                      className="h-auto p-1 text-gray-500 hover:text-red-500"
                    >
                      <X size={16} />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">No inclusions added yet</p>
            )}
          </div>
          
          {form.formState.errors.inclusions && (
            <p className="text-sm text-red-500">{form.formState.errors.inclusions.message}</p>
          )}
        </div>
        
        {form.formState.errors.root && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {form.formState.errors.root.message}
          </div>
        )}
        
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Creating Package...' : 'Create Package'}
        </Button>
      </form>
    </Form>
  );
};

export default CountryPackageForm;
