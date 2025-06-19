
-- Drop the existing policy that might be causing issues
DROP POLICY IF EXISTS "Allow public insert on group_bookings" ON public.group_bookings;

-- Create a new policy that properly allows public access for inserting group bookings
CREATE POLICY "Enable public insert access for group_bookings" 
  ON public.group_bookings 
  FOR INSERT 
  TO public
  WITH CHECK (true);

-- Also create a policy for reading (in case needed for admin purposes)
DROP POLICY IF EXISTS "Allow authenticated users to view group_bookings" ON public.group_bookings;

CREATE POLICY "Enable read access for authenticated users" 
  ON public.group_bookings 
  FOR SELECT 
  TO authenticated
  USING (true);
