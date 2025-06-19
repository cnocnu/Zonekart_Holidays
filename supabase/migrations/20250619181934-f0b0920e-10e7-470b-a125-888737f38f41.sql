
-- First, let's completely reset the RLS policies for group_bookings
DROP POLICY IF EXISTS "Allow anonymous insert on group_bookings" ON public.group_bookings;
DROP POLICY IF EXISTS "Allow authenticated users to view group_bookings" ON public.group_bookings;
DROP POLICY IF EXISTS "Enable public insert access for group_bookings" ON public.group_bookings;
DROP POLICY IF EXISTS "Enable read access for authenticated users" ON public.group_bookings;
DROP POLICY IF EXISTS "Allow public insert on group_bookings" ON public.group_bookings;

-- Temporarily disable RLS to test
ALTER TABLE public.group_bookings DISABLE ROW LEVEL SECURITY;

-- Re-enable RLS
ALTER TABLE public.group_bookings ENABLE ROW LEVEL SECURITY;

-- Create a simple policy that allows all operations for anonymous users
CREATE POLICY "Allow all operations for anonymous users" 
  ON public.group_bookings 
  FOR ALL 
  TO anon
  USING (true)
  WITH CHECK (true);

-- Also allow all operations for authenticated users
CREATE POLICY "Allow all operations for authenticated users" 
  ON public.group_bookings 
  FOR ALL 
  TO authenticated
  USING (true)
  WITH CHECK (true);
