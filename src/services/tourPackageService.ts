
import { supabase } from '@/integrations/supabase/client';
import { PackageType } from '@/data/packagesData';

export type TourPackageFromDB = {
  id: number;
  package_name: string;
  destination: string;
  price_in_inr: number;
  duration_nights: string;
  travel_dates: string;
  min_pax: number;
  image: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export async function getTourPackages(): Promise<TourPackageFromDB[]> {
  const { data, error } = await supabase
    .from('tour_packages')
    .select('*');
    
  if (error) {
    console.error('Error fetching tour packages:', error);
    return [];
  }
  
  return data || [];
}

export async function getTourPackageById(id: number): Promise<TourPackageFromDB | null> {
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

export async function getTourPackagesByDestination(destination: string): Promise<TourPackageFromDB[]> {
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
