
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
    // Insert data into inquiries table without using select()
    const { error } = await supabase
      .from('inquiries')
      .insert({
        name: contactData.name,
        email: contactData.email,
        phone_number: contactData.phone_number,
        interested_package: contactData.interested_package,
        message: contactData.message || null
      }, { returning: 'minimal' });
    
    if (error) {
      console.error('Error submitting inquiry:', error);
      throw error;
    }
    
    console.log('Contact message submitted successfully');
    return { success: true };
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

export const updateContactStatus = async (id: string) => {
  try {
    // Since there's no status column, we'll just verify the inquiry exists
    const { data, error } = await supabase
      .from('inquiries')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) {
      throw error;
    }
    
    return { success: true, data };
  } catch (error) {
    console.error('Error updating inquiry:', error);
    return { success: false, error };
  }
};
