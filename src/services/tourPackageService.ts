
import { supabase } from '@/integrations/supabase/client';
import { PackageType } from '@/data/packagesData';

export async function getTourPackages() {
  const { data, error } = await supabase
    .from('tour_packages')
    .select('*');
    
  if (error) {
    console.error('Error fetching tour packages:', error);
    return [];
  }
  
  return data || [];
}

export async function getTourPackageById(id: number) {
  const { data, error } = await supabase
    .from('tour_packages')
    .select('*')
    .eq('id', id)
    .single();
    
  if (error) {
    console.error(`Error fetching tour package with id ${id}:`, error);
    return null;
  }
  
  return data;
}

export async function getTourPackagesByDestination(destination: string) {
  const { data, error } = await supabase
    .from('tour_packages')
    .select('*')
    .ilike('destination', `%${destination}%`);
    
  if (error) {
    console.error(`Error fetching tour packages for destination ${destination}:`, error);
    return [];
  }
  
  return data || [];
}
