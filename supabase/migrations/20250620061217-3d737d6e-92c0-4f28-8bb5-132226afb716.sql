
-- First, check if RLS is enabled on google_reviews table
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE tablename = 'google_reviews';

-- Check existing policies on google_reviews table
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies 
WHERE tablename = 'google_reviews';

-- Enable RLS on google_reviews table if not already enabled
ALTER TABLE public.google_reviews ENABLE ROW LEVEL SECURITY;

-- Create a policy to allow all users to read google_reviews
CREATE POLICY "Allow public read access to google_reviews" 
  ON public.google_reviews 
  FOR SELECT 
  TO public
  USING (true);
