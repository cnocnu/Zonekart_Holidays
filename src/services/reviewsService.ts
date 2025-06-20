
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

// Enhanced function to extract rating from review text
export const extractRating = (reviewText: string | null): number => {
  if (!reviewText) return 5;
  
  // Look for explicit star ratings (e.g., "5 stars", "4 star", etc.)
  const starMatch = reviewText.match(/(\d)\s*stars?/i);
  if (starMatch) {
    const stars = parseInt(starMatch[1]);
    return stars >= 1 && stars <= 5 ? stars : 5;
  }
  
  // Look for rating patterns like "Rating: 4/5" or "4/5 stars"
  const ratingMatch = reviewText.match(/(\d)\/5|rating:\s*(\d)/i);
  if (ratingMatch) {
    const rating = parseInt(ratingMatch[1] || ratingMatch[2]);
    return rating >= 1 && rating <= 5 ? rating : 5;
  }
  
  // Analyze sentiment based on keywords
  const lowerText = reviewText.toLowerCase();
  
  // Very positive indicators (5 stars)
  if (lowerText.includes('excellent') || lowerText.includes('amazing') || 
      lowerText.includes('outstanding') || lowerText.includes('perfect') ||
      lowerText.includes('fantastic') || lowerText.includes('wonderful')) {
    return 5;
  }
  
  // Positive indicators (4 stars)
  if (lowerText.includes('good') || lowerText.includes('great') || 
      lowerText.includes('nice') || lowerText.includes('satisfied') ||
      lowerText.includes('recommend')) {
    return 4;
  }
  
  // Negative indicators (2-3 stars)
  if (lowerText.includes('bad') || lowerText.includes('poor') || 
      lowerText.includes('disappointing') || lowerText.includes('not good')) {
    return 2;
  }
  
  // Very negative indicators (1 star)
  if (lowerText.includes('terrible') || lowerText.includes('awful') || 
      lowerText.includes('horrible') || lowerText.includes('worst')) {
    return 1;
  }
  
  // Default to 5 stars for neutral or positive-sounding reviews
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
    image: `https://ui-avatars.com/api/?name=${encodeURIComponent(review["Reviewer Name"] || "Anonymous")}&background=random&color=fff&size=100`,
    destination: "Zonekart Holidays Experience",
    date: review["Time Posted"] || "Recently",
    comment: review["Review Summary"] || "Had an amazing experience with Zonekart Holidays! Highly recommended for anyone looking for a memorable travel experience.",
    rating: extractRating(review["Review Summary"]),
    reviewCount: parseCount(review["Review Count"]),
    photoCount: parseCount(review["Photo Count"]),
    isNew: index < 3 // Mark the first 3 reviews as new for highlighting
  }));
};
