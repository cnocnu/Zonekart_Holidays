
// If this file exists, I'm adding the missing type definition
import { supabase } from '@/integrations/supabase/client';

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
  return data;
};

export const getCountryPackageById = async (id: string) => {
  const { data, error } = await supabase
    .from('countries')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw new Error(`Error fetching country package: ${error.message}`);
  return data;
};
