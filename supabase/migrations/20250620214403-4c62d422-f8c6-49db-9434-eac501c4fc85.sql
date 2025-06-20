
-- Create a table for admin comments on inquiries and bookings
CREATE TABLE public.admin_comments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  inquiry_id UUID REFERENCES public.inquiries(id) ON DELETE CASCADE,
  booking_id UUID REFERENCES public.group_bookings(id) ON DELETE CASCADE,
  comment_text TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  CONSTRAINT check_single_reference CHECK (
    (inquiry_id IS NOT NULL AND booking_id IS NULL) OR 
    (inquiry_id IS NULL AND booking_id IS NOT NULL)
  )
);

-- Add Row Level Security (RLS) 
ALTER TABLE public.admin_comments ENABLE ROW LEVEL SECURITY;

-- Policy to allow authenticated users (admins) to manage comments
CREATE POLICY "Authenticated users can manage admin comments" 
  ON public.admin_comments 
  FOR ALL 
  USING (auth.role() = 'authenticated');
