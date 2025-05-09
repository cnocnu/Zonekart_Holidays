
import { supabase } from '@/integrations/supabase/client';

/**
 * Updates the image for a country package
 * @param packageId - The ID of the country package
 * @param imageUrl - The URL of the image to download
 * @returns The updated package with new image path
 */
export const updatePackageImage = async (packageId: string, imageUrl: string) => {
  try {
    // Download the image
    const response = await fetch(imageUrl);
    if (!response.ok) {
      throw new Error('Failed to download image');
    }
    
    const imageBlob = await response.blob();
    
    // Convert to File object for upload
    const fileName = `country-${packageId}-${Date.now()}.${imageBlob.type.split('/')[1] || 'jpg'}`;
    const file = new File([imageBlob], fileName, { type: imageBlob.type });
    
    // Upload to Supabase Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('travel_packages')
      .upload(fileName, file);
      
    if (uploadError) {
      throw new Error(`Error uploading image: ${uploadError.message}`);
    }
    
    // Get the public URL
    const { data: publicUrlData } = supabase.storage
      .from('travel_packages')
      .getPublicUrl(fileName);
      
    const publicUrl = publicUrlData.publicUrl;
    
    // Update the package with new image path
    const { data: updatedPackage, error: updateError } = await supabase
      .from('countries')
      .update({ image_path: publicUrl })
      .eq('id', packageId)
      .select('*')
      .single();
      
    if (updateError) {
      throw new Error(`Error updating package: ${updateError.message}`);
    }
    
    return updatedPackage;
  } catch (error) {
    console.error('Image update failed:', error);
    throw error;
  }
};
