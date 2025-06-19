
-- Create the group_bookings table
CREATE TABLE public.group_bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  destination TEXT NOT NULL,
  preferred_month TEXT,
  travel_date DATE,
  city_of_origin TEXT,
  travel_duration TEXT,
  group_type TEXT,
  num_people INTEGER,
  num_rooms INTEGER,
  num_adults INTEGER,
  num_children INTEGER,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Add Row Level Security (RLS) to the table
ALTER TABLE public.group_bookings ENABLE ROW LEVEL SECURITY;

-- Create a policy to allow public access for inserting group bookings
-- This allows anonymous users to submit group booking requests
CREATE POLICY "Allow public insert on group_bookings" 
  ON public.group_bookings 
  FOR INSERT 
  WITH CHECK (true);

-- Create a policy to allow authenticated users to view all group bookings
-- This is useful for admin purposes
CREATE POLICY "Allow authenticated users to view group_bookings" 
  ON public.group_bookings 
  FOR SELECT 
  USING (auth.role() = 'authenticated');
