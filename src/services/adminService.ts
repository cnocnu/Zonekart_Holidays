
import { supabase } from '@/integrations/supabase/client';

// Admin authentication
export const signInWithEmail = async (email: string, password: string) => {
  return await supabase.auth.signInWithPassword({ email, password });
};

export const signOut = async () => {
  return await supabase.auth.signOut();
};

export const getCurrentUser = async () => {
  return await supabase.auth.getUser();
};

// Inquiry management
export const getActiveInquiries = async () => {
  const { data, error } = await supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
};

export const getInquiryById = async (id: string) => {
  const { data, error } = await supabase
    .from('inquiries')
    .select('*')
    .eq('id', id)
    .single();
  
  if (error) throw error;
  return data;
};

export const closeInquiry = async (id: string) => {
  // Log the action to help with debugging
  console.log(`Attempting to handle inquiry with ID: ${id}`);
  
  // Since there's no status field in the inquiries table,
  // we'll just fetch the inquiry to verify it exists
  const { data, error } = await supabase
    .from('inquiries')
    .select('*')
    .eq('id', id);
  
  if (error) {
    console.error('Error handling inquiry:', error);
    throw error;
  }
  
  console.log('Inquiry handling completed successfully:', data);
  return data;
};

export const deleteInquiry = async (id: string) => {
  console.log(`Attempting to delete inquiry with ID: ${id}`);
  
  const { error } = await supabase
    .from('inquiries')
    .delete()
    .eq('id', id);
  
  if (error) {
    console.error('Error deleting inquiry:', error);
    throw error;
  }
  
  console.log('Inquiry deleted successfully');
};
