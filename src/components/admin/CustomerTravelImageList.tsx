
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Pencil } from 'lucide-react';
import type { CustomerTravelImage } from '@/services/customerTravelImagesService';

interface CustomerTravelImageListProps {
  images: CustomerTravelImage[];
  onDelete: (id: string) => void;
  onEdit: (image: CustomerTravelImage) => void;
}

const CustomerTravelImageList: React.FC<CustomerTravelImageListProps> = ({ 
  images, 
  onDelete,
  onEdit
}) => {
  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (images.length === 0) {
    return (
      <div className="text-center p-4 text-gray-500">
        No customer travel images uploaded yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {images.map((image) => (
        <Card key={image.id} className="overflow-hidden">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-1/3 h-48">
              <img 
                src={image.image_url} 
                alt={`Travelers in ${image.country}`} 
                className="w-full h-full object-cover"
              />
            </div>
            <CardContent className="flex-grow p-4">
              <div className="flex flex-col h-full justify-between">
                <div>
                  <h3 className="font-medium text-lg">{image.country}</h3>
                  <p className="text-sm text-gray-500">
                    Group Size: {image.number_of_people} {image.number_of_people === 1 ? 'person' : 'people'}
                  </p>
                  <p className="text-sm text-gray-500">
                    Travel Date: {formatDate(image.travel_date)}
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    Uploaded: {formatDate(image.uploaded_at)}
                  </p>
                </div>
                <div className="mt-4 flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => onEdit(image)}
                  >
                    <Pencil size={16} className="mr-1" /> Edit
                  </Button>
                  <Button 
                    variant="destructive" 
                    size="sm"
                    onClick={() => onDelete(image.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default CustomerTravelImageList;
