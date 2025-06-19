
-- Drop the existing policy that might be causing issues
DROP POLICY IF EXISTS "Enable public insert access for group_bookings" ON public.group_bookings;

-- Create a new policy that properly allows public access for inserting group bookings
CREATE POLICY "Allow anonymous insert on group_bookings" 
  ON public.group_bookings 
  FOR INSERT 
  TO anon, public
  WITH CHECK (true);

-- Also ensure the read policy exists for authenticated users
DROP POLICY IF EXISTS "Enable read access for authenticated users" ON public.group_bookings;

CREATE POLICY "Allow authenticated users to view group_bookings" 
  ON public.group_bookings 
  FOR SELECT 
  TO authenticated
  USING (true);
