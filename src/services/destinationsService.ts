
import { supabase } from '@/integrations/supabase/client';

export interface CountryDestination {
  id: string;
  name: string;
  description: string;
  price: number;
  inclusions: string[];
  image_path: string;
  created_at: string;
}

export const getCountriesByName = async (countryName: string): Promise<CountryDestination[]> => {
  try {
    const { data, error } = await supabase
      .from('countries')
      .select('id, name, description, price, inclusions, image_path, created_at')
      .ilike('name', `%${countryName}%`)
      .order('name');

    if (error) {
      console.error('Error fetching countries:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error in getCountriesByName:', error);
    return [];
  }
};

export const getAllCountries = async (): Promise<CountryDestination[]> => {
  try {
    const { data, error } = await supabase
      .from('countries')
      .select('id, name, description, price, inclusions, image_path, created_at')
      .order('name');

    if (error) {
      console.error('Error fetching countries:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error in getAllCountries:', error);
    return [];
  }
};
