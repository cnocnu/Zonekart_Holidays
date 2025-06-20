
import { supabase } from "@/integrations/supabase/client";
import { Database } from "@/integrations/supabase/types";

type GroupBookingInsert = Database['public']['Tables']['group_bookings']['Insert'];
type GroupBooking = Database['public']['Tables']['group_bookings']['Row'];

export const groupBookingService = {
  async createGroupBooking(bookingData: Omit<GroupBookingInsert, 'id' | 'created_at'>) {
    console.log('Service: Starting createGroupBooking with data:', bookingData);
    
    try {
      // Perform the insert directly without connection test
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

  async getGroupBookings(): Promise<GroupBooking[]> {
    try {
      const { data, error } = await supabase
        .from('group_bookings')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching group bookings:', error);
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error('Error in getGroupBookings:', error);
      throw error;
    }
  },

  async deleteGroupBooking(id: string): Promise<void> {
    console.log(`Attempting to delete group booking with ID: ${id}`);
    
    try {
      const { error } = await supabase
        .from('group_bookings')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting group booking:', error);
        throw error;
      }

      console.log('Group booking deleted successfully');
    } catch (error) {
      console.error('Error in deleteGroupBooking:', error);
      throw error;
    }
  }
};
