
import { supabase } from '@/integrations/supabase/client';

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  interested_package: string;
  message: string;
}

export const submitContactMessage = async (contactData: ContactMessage) => {
  try {
    const { data, error } = await supabase
      .from('contact_messages')
      .insert(contactData)
      .select();
    
    if (error) {
      console.error('Error submitting contact message:', error);
      throw error;
    }
    
    return { success: true, data };
  } catch (error) {
    console.error('Failed to submit contact message:', error);
    return { success: false, error };
  }
};

export const getContactMessages = async () => {
  try {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('submission_date', { ascending: false });
    
    if (error) {
      throw error;
    }
    
    return data || [];
  } catch (error) {
    console.error('Error fetching contact messages:', error);
    return [];
  }
};

export const updateContactStatus = async (id: string, status: string) => {
  try {
    const { error } = await supabase
      .from('contact_messages')
      .update({ status })
      .eq('id', id);
    
    if (error) {
      throw error;
    }
    
    return { success: true };
  } catch (error) {
    console.error('Error updating contact status:', error);
    return { success: false, error };
  }
};
