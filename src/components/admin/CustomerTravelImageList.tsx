
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Pencil, Eye, Trash2 } from 'lucide-react';
import type { CustomerTravelImage } from '@/services/customerTravelImagesService';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';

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
  // State for managing the image preview modal
  const [viewImage, setViewImage] = useState<CustomerTravelImage | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Open image preview modal
  const handleViewImage = (image: CustomerTravelImage) => {
    setViewImage(image);
    setIsModalOpen(true);
  };

  if (images.length === 0) {
    return (
      <div className="text-center p-4 text-gray-500">
        No customer travel images uploaded yet.
      </div>
    );
  }

  return (
    <>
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
                      onClick={() => handleViewImage(image)}
                    >
                      <Eye size={16} className="mr-1" /> View
                    </Button>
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
                      <Trash2 size={16} className="mr-1" /> Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>

      {/* Image Preview Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>
              {viewImage?.country} - {viewImage?.number_of_people} {viewImage?.number_of_people === 1 ? 'person' : 'people'}
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col space-y-4">
            <div className="rounded-md overflow-hidden">
              {viewImage && (
                <img
                  src={viewImage.image_url}
                  alt={`Travelers in ${viewImage.country}`}
                  className="w-full object-contain max-h-[70vh]"
                />
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
              <div>
                <span className="font-medium">Country:</span> {viewImage?.country}
              </div>
              <div>
                <span className="font-medium">Group Size:</span> {viewImage?.number_of_people} {viewImage?.number_of_people === 1 ? 'person' : 'people'}
              </div>
              <div>
                <span className="font-medium">Travel Date:</span> {viewImage && formatDate(viewImage.travel_date)}
              </div>
              <div>
                <span className="font-medium">Uploaded:</span> {viewImage && formatDate(viewImage.uploaded_at)}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CustomerTravelImageList;
