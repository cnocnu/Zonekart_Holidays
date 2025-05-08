
import { supabase } from '@/integrations/supabase/client';
import { v4 as uuidv4 } from 'uuid';

export type CountryPackage = {
  id: string;
  name: string;
  description: string;
  price: number;
  inclusions: string[];
  image_path: string;
  created_at: string;
};

export type CreateCountryPackageDto = {
  name: string;
  description: string;
  price: number;
  inclusions: string[];
  imageFile: File;
};

export async function getCountryPackages(): Promise<CountryPackage[]> {
  const { data, error } = await supabase
    .from('countries')
    .select('*')
    .order('created_at', { ascending: false });
    
  if (error) {
    console.error('Error fetching country packages:', error);
    throw error;
  }
  
  return data || [];
}

export async function getCountryPackageByName(name: string): Promise<CountryPackage | null> {
  const { data, error } = await supabase
    .from('countries')
    .select('*')
    .eq('name', name)
    .maybeSingle();
    
  if (error) {
    console.error(`Error fetching country package with name ${name}:`, error);
    throw error;
  }
  
  return data;
}

export async function getCountryPackageById(id: string): Promise<CountryPackage | null> {
  const { data, error } = await supabase
    .from('countries')
    .select('*')
    .eq('id', id)
    .maybeSingle();
    
  if (error) {
    console.error(`Error fetching country package with id ${id}:`, error);
    throw error;
  }
  
  return data;
}

export async function createCountryPackage(packageData: CreateCountryPackageDto): Promise<CountryPackage> {
  const { name, description, price, inclusions, imageFile } = packageData;
  
  // Create a unique file name based on country name and a random ID
  const fileExt = imageFile.name.split('.').pop();
  const fileName = `${name.toLowerCase().replace(/\s+/g, '-')}-${uuidv4().substring(0, 8)}.${fileExt}`;
  const filePath = `${fileName}`;
  
  // Upload image to storage
  const { data: uploadData, error: uploadError } = await supabase
    .storage
    .from('travel_packages')
    .upload(filePath, imageFile, {
      cacheControl: '3600',
      upsert: false,
      contentType: imageFile.type
    });
  
  if (uploadError) {
    console.error('Error uploading file:', uploadError);
    throw uploadError;
  }
  
  // Get public URL for the uploaded image
  const { data: publicUrlData } = supabase
    .storage
    .from('travel_packages')
    .getPublicUrl(filePath);
  
  const publicUrl = publicUrlData?.publicUrl;
  
  if (!publicUrl) {
    throw new Error('Failed to get public URL for the uploaded image');
  }
  
  // Save country package data to the database
  const { data, error } = await supabase
    .from('countries')
    .insert([
      {
        name,
        description,
        price,
        inclusions,
        image_path: publicUrl
      }
    ])
    .select()
    .single();
  
  if (error) {
    // If database insert fails, try to delete the uploaded file
    try {
      await supabase.storage.from('travel_packages').remove([filePath]);
    } catch (deleteError) {
      console.error('Failed to delete file after database error:', deleteError);
    }
    
    console.error('Error creating country package:', error);
    throw error;
  }
  
  return data;
}

export async function deleteCountryPackage(id: string): Promise<void> {
  // First, get the country package to find the image path
  const { data: countryPackage, error: fetchError } = await supabase
    .from('countries')
    .select('*')
    .eq('id', id)
    .single();
    
  if (fetchError) {
    console.error(`Error fetching country package with id ${id}:`, fetchError);
    throw fetchError;
  }
  
  // Extract file name from the image URL
  const imageUrl = countryPackage.image_path;
  const fileName = imageUrl.split('/').pop();
  
  // Delete the record from the database
  const { error: deleteError } = await supabase
    .from('countries')
    .delete()
    .eq('id', id);
    
  if (deleteError) {
    console.error(`Error deleting country package with id ${id}:`, deleteError);
    throw deleteError;
  }
  
  // Delete the image from storage
  try {
    await supabase.storage.from('travel_packages').remove([fileName]);
  } catch (deleteImageError) {
    console.error('Failed to delete image file:', deleteImageError);
    // We don't throw here because the database record is already deleted
  }
}
