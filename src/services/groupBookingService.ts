
import { supabase } from "@/integrations/supabase/client";
import { Database } from "@/integrations/supabase/types";

type GroupBookingInsert = Database['public']['Tables']['group_bookings']['Insert'];

export const groupBookingService = {
  async createGroupBooking(bookingData: Omit<GroupBookingInsert, 'id' | 'created_at'>) {
    const { data, error } = await supabase
      .from('group_bookings')
      .insert([bookingData])
      .select()
      .single();

    if (error) {
      console.error('Error creating group booking:', error);
      throw error;
    }

    return data;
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
