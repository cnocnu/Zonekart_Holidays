
import { supabase } from '@/integrations/supabase/client';

export interface ContactMessage {
  name: string;
  email: string;
  phone_number: string;
  interested_package: string;
  message?: string;
}

export const submitContactMessage = async (contactData: ContactMessage) => {
  console.log('Submitting contact message:', contactData);
  try {
    const { data, error } = await supabase
      .from('inquiries')
      .insert([contactData])
      .select();
    
    if (error) {
      console.error('Error submitting inquiry:', error);
      throw error;
    }
    
    console.log('Contact message submitted successfully:', data);
    return { success: true, data };
  } catch (error) {
    console.error('Failed to submit inquiry:', error);
    return { success: false, error };
  }
};

export const getContactMessages = async () => {
  try {
    const { data, error } = await supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      throw error;
    }
    
    return data || [];
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    return [];
  }
};

export const updateContactStatus = async (id: string, status: string) => {
  try {
    const { error } = await supabase
      .from('inquiries')
      .update({ status })
      .eq('id', id);
    
    if (error) {
      throw error;
    }
    
    return { success: true };
  } catch (error) {
    console.error('Error updating inquiry status:', error);
    return { success: false, error };
  }
};
