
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
