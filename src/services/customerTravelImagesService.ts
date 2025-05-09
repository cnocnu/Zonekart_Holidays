import { supabase } from '@/integrations/supabase/client';

export interface CustomerTravelImage {
  id: string;
  image_url: string;
  country: string;
  number_of_people: number;
  travel_date: string;
  uploaded_at: string;
}

export interface CreateCustomerTravelImageDto {
  imageFile: File;
  country: string;
  numberOfPeople: number;
  daysAgo: number;
}

export interface UpdateCustomerTravelImageDto {
  id: string;
  imageFile?: File;
  country: string;
  numberOfPeople: number;
  daysAgo: number;
}

export const uploadCustomerTravelImage = async (data: CreateCustomerTravelImageDto) => {
  // Validate required fields
  if (!data.imageFile || !data.country || !data.numberOfPeople || data.daysAgo === undefined) {
    throw new Error('All fields are required');
  }

  // Calculate travel date based on days ago
  const currentDate = new Date();
  const travelDate = new Date(currentDate);
  travelDate.setDate(currentDate.getDate() - data.daysAgo);
  const formattedTravelDate = travelDate.toISOString().split('T')[0]; // Format as YYYY-MM-DD

  // Generate a unique file name
  const fileName = `customer-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const fileExt = data.imageFile.name.split('.').pop();
  const filePath = `customer_images/${fileName}.${fileExt}`;

  // Upload image to Supabase storage
  const { data: uploadData, error: uploadError } = await supabase.storage
    .from('travel_packages')
    .upload(filePath, data.imageFile, {
      cacheControl: '3600',
      upsert: false
    });

  if (uploadError) {
    throw new Error(`Error uploading image: ${uploadError.message}`);
  }

  // Get public URL for image
  const { data: publicUrlData } = supabase.storage
    .from('travel_packages')
    .getPublicUrl(filePath);

  // Insert record into customer_travel_images table
  const { data: imageData, error: insertError } = await supabase
    .from('customer_travel_images')
    .insert({
      image_url: publicUrlData.publicUrl,
      country: data.country,
      number_of_people: data.numberOfPeople,
      travel_date: formattedTravelDate
    })
    .select()
    .single();

  if (insertError) {
    throw new Error(`Error creating travel image record: ${insertError.message}`);
  }

  return imageData as CustomerTravelImage;
};

export const updateCustomerTravelImage = async (data: UpdateCustomerTravelImageDto) => {
  // Validate required fields
  if (!data.id || !data.country || !data.numberOfPeople || data.daysAgo === undefined) {
    throw new Error('All fields except image are required');
  }

  // Calculate travel date based on days ago
  const currentDate = new Date();
  const travelDate = new Date(currentDate);
  travelDate.setDate(currentDate.getDate() - data.daysAgo);
  const formattedTravelDate = travelDate.toISOString().split('T')[0]; // Format as YYYY-MM-DD

  let imageUrl = null;

  // If a new image is provided, upload it
  if (data.imageFile) {
    // Get the current image URL to replace it later
    const { data: imageData, error: fetchError } = await supabase
      .from('customer_travel_images')
      .select('image_url')
      .eq('id', data.id)
      .single();

    if (fetchError) {
      throw new Error(`Error fetching image data: ${fetchError.message}`);
    }

    // Generate a unique file name
    const fileName = `customer-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const fileExt = data.imageFile.name.split('.').pop();
    const filePath = `customer_images/${fileName}.${fileExt}`;

    // Upload new image to Supabase storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('travel_packages')
      .upload(filePath, data.imageFile, {
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) {
      throw new Error(`Error uploading image: ${uploadError.message}`);
    }

    // Get public URL for the new image
    const { data: publicUrlData } = supabase.storage
      .from('travel_packages')
      .getPublicUrl(filePath);

    imageUrl = publicUrlData.publicUrl;

    // Try to delete the old image if it exists
    if (imageData?.image_url) {
      // Extract the filename from the URL
      const url = new URL(imageData.image_url);
      const pathParts = url.pathname.split('/');
      const filePath = pathParts.slice(pathParts.indexOf('travel_packages') + 1).join('/');

      // Delete the image from storage if it exists
      if (filePath) {
        const { error: storageError } = await supabase.storage
          .from('travel_packages')
          .remove([filePath]);

        if (storageError) {
          console.error('Error deleting old image file:', storageError);
          // Continue with update even if old image deletion fails
        }
      }
    }
  }

  // Update record in customer_travel_images table
  const updateData: Record<string, any> = {
    country: data.country,
    number_of_people: data.numberOfPeople,
    travel_date: formattedTravelDate
  };
  
  // Only add image_url if a new image was uploaded
  if (imageUrl) {
    updateData.image_url = imageUrl;
  }

  const { data: updatedData, error: updateError } = await supabase
    .from('customer_travel_images')
    .update(updateData)
    .eq('id', data.id)
    .select()
    .single();

  if (updateError) {
    throw new Error(`Error updating travel image: ${updateError.message}`);
  }

  return updatedData as CustomerTravelImage;
};

export const getCustomerTravelImages = async () => {
  const { data, error } = await supabase
    .from('customer_travel_images')
    .select('*')
    .order('uploaded_at', { ascending: false });

  if (error) throw new Error(`Error fetching customer travel images: ${error.message}`);
  return data as CustomerTravelImage[];
};

export const deleteCustomerTravelImage = async (id: string) => {
  // Get the image record to find the image URL
  const { data: imageData, error: fetchError } = await supabase
    .from('customer_travel_images')
    .select('image_url')
    .eq('id', id)
    .single();

  if (fetchError) {
    throw new Error(`Error fetching image data: ${fetchError.message}`);
  }

  if (imageData?.image_url) {
    // Extract the filename from the URL
    const imageUrl = new URL(imageData.image_url);
    const pathParts = imageUrl.pathname.split('/');
    const filePath = pathParts.slice(pathParts.indexOf('travel_packages') + 1).join('/');

    // Delete the image from storage if it exists
    if (filePath) {
      const { error: storageError } = await supabase.storage
        .from('travel_packages')
        .remove([filePath]);

      if (storageError) {
        console.error('Error deleting image file:', storageError);
        // Continue with deletion of the record even if image deletion fails
      }
    }
  }

  // Delete the record from the database
  const { error: deleteError } = await supabase
    .from('customer_travel_images')
    .delete()
    .eq('id', id);

  if (deleteError) {
    throw new Error(`Error deleting customer travel image: ${deleteError.message}`);
  }

  return true;
};

export const getCustomerTravelImagesByCountry = async (countryName: string) => {
  const { data, error } = await supabase
    .from('customer_travel_images')
    .select('*')
    .eq('country', countryName)
    .order('uploaded_at', { ascending: false });

  if (error) throw new Error(`Error fetching customer travel images: ${error.message}`);
  return data as CustomerTravelImage[];
};
