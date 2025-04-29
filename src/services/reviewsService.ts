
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

// Sample data to use when no reviews are available
const sampleReviews: GoogleReview[] = [
  {
    "Reviewer Name": "Arjun Sharma",
    "Review Summary": "Amazing experience with ZoneKart Travels! The trip to Vizag was perfectly organized and our guide was exceptional. Will definitely book with them again.",
    "Review Count": "12",
    "Photo Count": "5",
    "Time Posted": "2 weeks ago"
  },
  {
    "Reviewer Name": "Priya Patel",
    "Review Summary": "Wonderful tour package to Araku Valley. Everything from accommodation to transportation was first class. Highly recommend their services!",
    "Review Count": "8",
    "Photo Count": "3",
    "Time Posted": "1 month ago"
  },
  {
    "Reviewer Name": "Ravi Kumar",
    "Review Summary": "Great customer service and attention to detail. Our family trip was hassle-free thanks to ZoneKart Travels.",
    "Review Count": "5",
    "Photo Count": "2",
    "Time Posted": "3 weeks ago"
  }
];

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
    
    console.log(`Successfully fetched ${data?.length || 0} reviews`);
    
    // If no data is returned from Supabase, use sample reviews
    if (!data || data.length === 0) {
      console.log('No reviews found in database, using sample reviews instead');
      return sampleReviews;
    }
    
    return data;
  } catch (error) {
    console.error('Failed to fetch reviews:', error);
    // Return sample reviews on error
    console.log('Returning sample reviews due to error');
    return sampleReviews;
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
  
  console.log(`Formatting ${reviews.length} reviews for display`);
  
  return reviews.map((review, index) => ({
    id: index + 1,
    name: review["Reviewer Name"] || "Anonymous",
    image: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 100)}.jpg`,
    destination: "",
    date: review["Time Posted"] || "",
    comment: review["Review Summary"] || "",
    rating: 5, // Default to 5-star rating
    reviewCount: parseCount(review["Review Count"]),
    photoCount: parseCount(review["Photo Count"]),
    isNew: index === 0 // Mark the first review as new for highlighting
  }));
};
