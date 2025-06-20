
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
      .select('*')
      .order('Time Posted', { ascending: false, nullsFirst: false });
    
    if (error) {
      console.error('Error fetching Google reviews:', error);
      throw error;
    }
    
    console.log('Successfully fetched reviews:', data);
    
    return data || [];
  } catch (error) {
    console.error('Failed to fetch reviews:', error);
    return [];
  }
};

// Helper function to convert review count and photo count strings to numbers
export const parseCount = (count: string | null): number => {
  if (!count) return 0;
  const num = parseInt(count);
  return isNaN(num) ? 0 : num;
};

// Helper function to generate star rating from review text or default to 5
export const extractRating = (reviewText: string | null): number => {
  if (!reviewText) return 5;
  
  // Look for star ratings in the review text
  const starMatch = reviewText.match(/(\d)\s*star/i);
  if (starMatch) {
    const stars = parseInt(starMatch[1]);
    return stars >= 1 && stars <= 5 ? stars : 5;
  }
  
  // Default to 5 stars for positive-sounding reviews
  return 5;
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
    name: review["Reviewer Name"] || "Anonymous Reviewer",
    image: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 100)}.jpg`,
    destination: "Travel Experience",
    date: review["Time Posted"] || "Recently",
    comment: review["Review Summary"] || "Had an amazing experience with Zonekart Holidays! Highly recommended for anyone looking for a memorable travel experience.",
    rating: extractRating(review["Review Summary"]),
    reviewCount: parseCount(review["Review Count"]),
    photoCount: parseCount(review["Photo Count"]),
    isNew: index < 3 // Mark the first 3 reviews as new for highlighting
  }));
};
