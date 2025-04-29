
import { supabase } from '@/integrations/supabase/client';

export type GoogleReview = {
  id?: number;
  "Reviewer Name": string | null;
  "Review Summary": string | null;
  "Review Count": string | null;
  "Photo Count": string | null;
  "Time Posted": string | null;
};

export type FormattedReview = {
  id: number;
  name: string;
  image: string;
  destination: string;
  date: string;
  comment: string;
  rating: number;
  reviewCount: number;
  photoCount: number;
  isNew?: boolean;
};

export const getGoogleReviews = async (): Promise<GoogleReview[]> => {
  try {
    console.log('Fetching Google reviews from Supabase...');
    const { data, error } = await supabase
      .from('google_reviews')
      .select('*');
    
    if (error) {
      console.error('Error fetching Google reviews:', error);
      throw error;
    }
    
    console.log('Successfully fetched reviews:', data);
    
    // Return the data from Supabase without falling back to sample reviews
    return data || [];
  } catch (error) {
    console.error('Failed to fetch reviews:', error);
    // Return empty array instead of sample reviews on error
    return [];
  }
};

// Helper function to convert review count and photo count strings to numbers
export const parseCount = (count: string | null): number => {
  if (!count) return 0;
  const num = parseInt(count);
  return isNaN(num) ? 0 : num;
};

// Format Google reviews for display
export const formatGoogleReviews = (reviews: GoogleReview[]): FormattedReview[] => {
  if (!reviews || reviews.length === 0) {
    console.log('No reviews to format');
    return [];
  }
  
  console.log('Formatting reviews for display:', reviews);
  
  return reviews.map((review, index) => ({
    id: index + 1,
    name: review["Reviewer Name"] || "Anonymous",
    image: `https://randomuser.me/api/portraits//${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 100)}.jpg`,
    destination: "",
    date: review["Time Posted"] || "",
    comment: review["Review Summary"] || "",
    rating: 5, // Default to 5-star rating
    reviewCount: parseCount(review["Review Count"]),
    photoCount: parseCount(review["Photo Count"]),
    isNew: index === 0 // Mark the first review as new for highlighting
  }));
};
