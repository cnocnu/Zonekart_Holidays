
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog';
import { X, Plus, Loader2, IndianRupee } from 'lucide-react';
import { type CountryPackage, updateCountryPackage } from '@/services/countryPackageService';

interface CountryPackageEditFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  packageData: CountryPackage | null;
}

const CountryPackageEditForm: React.FC<CountryPackageEditFormProps> = ({ 
  isOpen, 
  onClose, 
  onSuccess,
  packageData 
}) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState<number>(0);
  const [inclusions, setInclusions] = useState<string[]>([]);
  const [newInclusion, setNewInclusion] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load package data when opened
  useEffect(() => {
    if (packageData) {
      setName(packageData.name);
      setDescription(packageData.description);
      setPrice(packageData.price);
      setInclusions(packageData.inclusions);
      setImagePreview(packageData.image_path);
    }
  }, [packageData]);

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

  const handleAddInclusion = () => {
    if (newInclusion.trim()) {
      setInclusions([...inclusions, newInclusion.trim()]);
      setNewInclusion('');
    }
  };

  const handleRemoveInclusion = (index: number) => {
    const updatedInclusions = inclusions.filter((_, i) => i !== index);
    setInclusions(updatedInclusions);
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.trim();
    if (value === '' || /^\d+(\.\d*)?$/.test(value)) {
      setPrice(value === '' ? 0 : parseFloat(value));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !description || price <= 0 || inclusions.length === 0) {
      setError('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    setError(null);
    
    try {
      if (packageData) {
        await updateCountryPackage({
          id: packageData.id,
          name,
          description,
          price,
          inclusions,
          imageFile: imageFile || undefined
        });
        
        onSuccess();
        onClose();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while updating the package');
      console.error('Error updating package:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Country Package</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          {error && (
            <div className="bg-red-50 text-red-500 p-3 rounded-md text-sm">
              {error}
            </div>
          )}
          
          <div className="space-y-2">
            <Label htmlFor="name">Country Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Thailand"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the travel package..."
              rows={4}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="price">Price (INR)</Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <IndianRupee className="h-4 w-4 text-gray-500" />
              </div>
              <Input
                id="price"
                type="text"
                inputMode="numeric"
                value={price === 0 ? '' : price}
                onChange={handlePriceChange}
                className="pl-8"
                placeholder="Enter price in INR"
                required
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>Package Inclusions</Label>
            <div className="flex gap-2">
              <Input
                value={newInclusion}
                onChange={(e) => setNewInclusion(e.target.value)}
                placeholder="e.g., Hotel Stay"
              />
              <Button 
                type="button" 
                variant="secondary" 
                onClick={handleAddInclusion}
              >
                <Plus size={18} />
              </Button>
            </div>
            
            <div className="mt-2">
              {inclusions.length > 0 ? (
                <ul className="space-y-2">
                  {inclusions.map((inclusion, index) => (
                    <li 
                      key={index}
                      className="flex items-center justify-between bg-muted p-2 rounded-md"
                    >
                      <span>{inclusion}</span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveInclusion(index)}
                      >
                        <X size={16} />
                      </Button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">No inclusions added yet</p>
              )}
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="image">Package Image</Label>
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
              <div className="mt-2 relative w-full h-48 bg-gray-100 rounded-md overflow-hidden">
                <img 
                  src={imagePreview} 
                  alt="Package preview" 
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

export default CountryPackageEditForm;
