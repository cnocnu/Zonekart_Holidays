
import { supabase } from '@/integrations/supabase/client';

export type GoogleReview = {
  id?: number;
  "Reviewer Name": string | null;
  "Review Summary": string | null;
  "Review Count": string | null;
  "Photo Count": string | null;
  "Time Posted": string | null;
};

export const getGoogleReviews = async (): Promise<GoogleReview[]> => {
  const { data, error } = await supabase
    .from('google_reviews')
    .select('*');
  
  if (error) {
    console.error('Error fetching Google reviews:', error);
    throw error;
  }
  
  return data || [];
};
