import { supabase } from '@/integrations/supabase/client';

export interface CountryPackage {
  id: string;
  name: string;
  description: string;
  inclusions: string[];
  price: number;
  image_path: string;
  created_at: string;
}

export interface CreateCountryPackageDto {
  name: string;
  description: string;
  inclusions: string[];
  price: number;
  imageFile: File;
}

export interface UpdateCountryPackageDto {
  id: string;
  name: string;
  description: string;
  inclusions: string[];
  price: number;
  imageFile?: File;
}

export const createCountryPackage = async (data: CreateCountryPackageDto) => {
  if (!data.name || !data.description || !data.price || !data.inclusions || !data.inclusions.length || !data.imageFile) {
    throw new Error('All fields are required');
  }

  // Generate a unique file name based on country name
  const fileName = `${data.name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;
  const fileExt = data.imageFile.name.split('.').pop();
  const filePath = `${fileName}.${fileExt}`;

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

  // Insert record into countries table
  const { data: countryData, error: insertError } = await supabase
    .from('countries')
    .insert({
      name: data.name,
      description: data.description,
      price: data.price,
      inclusions: data.inclusions,
      image_path: publicUrlData.publicUrl
    })
    .select()
    .single();

  if (insertError) {
    throw new Error(`Error creating country package: ${insertError.message}`);
  }

  return countryData;
};

export const getCountryPackages = async () => {
  const { data, error } = await supabase
    .from('countries')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(`Error fetching country packages: ${error.message}`);
  return data as CountryPackage[];
};

export const getCountryPackageById = async (id: string) => {
  const { data, error } = await supabase
    .from('countries')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw new Error(`Error fetching country package: ${error.message}`);
  return data as CountryPackage;
};

export const deleteCountryPackage = async (id: string) => {
  // First get the package to find the image path
  const { data: packageData, error: fetchError } = await supabase
    .from('countries')
    .select('image_path')
    .eq('id', id)
    .single();

  if (fetchError) {
    throw new Error(`Error fetching package: ${fetchError.message}`);
  }

  if (packageData?.image_path) {
    // Extract the filename from the URL
    const imageUrl = new URL(packageData.image_path);
    const pathParts = imageUrl.pathname.split('/');
    const fileName = pathParts[pathParts.length - 1];

    // Delete the image from storage if it exists
    if (fileName) {
      const { error: storageError } = await supabase.storage
        .from('travel_packages')
        .remove([fileName]);

      if (storageError) {
        console.error('Error deleting image:', storageError);
        // Continue with deletion of the record even if image deletion fails
      }
    }
  }

  // Delete the record from the database
  const { error: deleteError } = await supabase
    .from('countries')
    .delete()
    .eq('id', id);

  if (deleteError) {
    throw new Error(`Error deleting country package: ${deleteError.message}`);
  }

  return true;
};

export const updateCountryPackage = async (data: UpdateCountryPackageDto) => {
  if (!data.id || !data.name || !data.description || !data.price || !data.inclusions || !data.inclusions.length) {
    throw new Error('All fields are required except image');
  }

  let imagePath = null;
  
  // If a new image is provided, upload it
  if (data.imageFile) {
    // Get the current image path to replace it later
    const { data: packageData, error: fetchError } = await supabase
      .from('countries')
      .select('image_path')
      .eq('id', data.id)
      .single();

    if (fetchError) {
      throw new Error(`Error fetching package: ${fetchError.message}`);
    }
    
    // Generate a unique file name based on country name
    const fileName = `${data.name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;
    const fileExt = data.imageFile.name.split('.').pop();
    const filePath = `${fileName}.${fileExt}`;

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

    imagePath = publicUrlData.publicUrl;
    
    // Try to delete the old image if it exists
    if (packageData?.image_path) {
      // Extract the filename from the URL
      const imageUrl = new URL(packageData.image_path);
      const pathParts = imageUrl.pathname.split('/');
      const oldFileName = pathParts[pathParts.length - 1];

      // Delete the old image from storage if it exists
      if (oldFileName) {
        const { error: storageError } = await supabase.storage
          .from('travel_packages')
          .remove([oldFileName]);

        if (storageError) {
          console.error('Error deleting old image:', storageError);
          // Continue with update even if old image deletion fails
        }
      }
    }
  }

  // Update record in countries table
  const updateData: Record<string, any> = {
    name: data.name,
    description: data.description,
    price: data.price,
    inclusions: data.inclusions
  };
  
  // Only add image_path if a new image was uploaded
  if (imagePath) {
    updateData.image_path = imagePath;
  }

  const { data: updatedData, error: updateError } = await supabase
    .from('countries')
    .update(updateData)
    .eq('id', data.id)
    .select()
    .single();

  if (updateError) {
    throw new Error(`Error updating country package: ${updateError.message}`);
  }

  return updatedData as CountryPackage;
};
