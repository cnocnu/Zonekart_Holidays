
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import AdminNavbar from '@/components/admin/AdminNavbar';
import CustomerTravelImageForm from '@/components/admin/CustomerTravelImageForm';
import CustomerTravelImageList from '@/components/admin/CustomerTravelImageList';
import CustomerTravelImageEditForm from '@/components/admin/CustomerTravelImageEditForm';
import { getCustomerTravelImages, deleteCustomerTravelImage } from '@/services/customerTravelImagesService';
import type { CustomerTravelImage } from '@/services/customerTravelImagesService';

const AdminCustomerImages = () => {
  const [images, setImages] = useState<CustomerTravelImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<CustomerTravelImage | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const navigate = useNavigate();
  
  // Check if user is logged in
  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        toast.error('Please login to access the admin area');
        navigate('/admin/login');
        return;
      }
      
      fetchImages();
    };
    
    checkAuth();
  }, [navigate]);
  
  const fetchImages = async () => {
    setIsLoading(true);
    try {
      const imagesData = await getCustomerTravelImages();
      setImages(imagesData);
    } catch (error) {
      console.error('Error fetching images:', error);
      toast.error('Failed to load customer travel images');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleImageCreated = () => {
    toast.success('Image uploaded successfully');
    fetchImages();
  };
  
  const handleDeleteImage = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this image?')) {
      try {
        await deleteCustomerTravelImage(id);
        toast.success('Image deleted successfully');
        fetchImages();
      } catch (error) {
        console.error('Error deleting image:', error);
        toast.error('Failed to delete image');
      }
    }
  };

  const handleEditImage = (image: CustomerTravelImage) => {
    setSelectedImage(image);
    setIsEditModalOpen(true);
  };

  const handleEditSuccess = () => {
    fetchImages();
    setIsEditModalOpen(false);
    setSelectedImage(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AdminNavbar />
      
      <div className="container px-4 py-8 mx-auto">
        <h1 className="text-3xl font-bold mb-8">Customer Travel Images</h1>
        
        <div className="grid md:grid-cols-12 gap-8">
          {/* Image Upload Form */}
          <div className="md:col-span-5">
            <Card>
              <CardHeader>
                <CardTitle>Upload New Image</CardTitle>
              </CardHeader>
              <CardContent>
                <CustomerTravelImageForm onSuccess={handleImageCreated} />
              </CardContent>
            </Card>
          </div>
          
          {/* Image List */}
          <div className="md:col-span-7">
            <Card>
              <CardHeader>
                <CardTitle>Existing Images</CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <p className="text-center py-8">Loading images...</p>
                ) : (
                  <CustomerTravelImageList 
                    images={images}
                    onDelete={handleDeleteImage}
                    onEdit={handleEditImage}
                  />
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <CustomerTravelImageEditForm
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedImage(null);
        }}
        onSuccess={handleEditSuccess}
        imageData={selectedImage}
      />
    </div>
  );
};

export default AdminCustomerImages;
