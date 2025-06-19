
import { supabase } from "@/integrations/supabase/client";
import { Database } from "@/integrations/supabase/types";

type GroupBookingInsert = Database['public']['Tables']['group_bookings']['Insert'];

export const groupBookingService = {
  async createGroupBooking(bookingData: Omit<GroupBookingInsert, 'id' | 'created_at'>) {
    console.log('Service: Starting createGroupBooking with data:', bookingData);
    
    try {
      // Test connection first
      const { data: testData, error: testError } = await supabase
        .from('group_bookings')
        .select('count(*)')
        .limit(1);
      
      if (testError) {
        console.error('Service: Connection test failed:', testError);
        throw new Error(`Database connection failed: ${testError.message}`);
      }
      
      console.log('Service: Connection test successful');

      // Perform the insert
      const { data, error } = await supabase
        .from('group_bookings')
        .insert([bookingData])
        .select()
        .single();

      if (error) {
        console.error('Service: Insert error details:', {
          message: error.message,
          code: error.code,
          details: error.details,
          hint: error.hint
        });
        throw error;
      }

      console.log('Service: Insert successful:', data);
      return data;
    } catch (error) {
      console.error('Service: Caught error in createGroupBooking:', error);
      throw error;
    }
  },

  async getGroupBookings() {
    const { data, error } = await supabase
      .from('group_bookings')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching group bookings:', error);
      throw error;
    }

    return data;
  }
};
