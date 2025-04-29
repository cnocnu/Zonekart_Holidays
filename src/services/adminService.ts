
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
    .is('status', null)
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
  console.log(`Attempting to close inquiry with ID: ${id}`);
  
  const { data, error } = await supabase
    .from('inquiries')
    .update({ status: 'closed' })
    .eq('id', id)
    .select(); // Add .select() to return the updated record
  
  if (error) {
    console.error('Error closing inquiry:', error);
    throw error;
  }
  
  console.log('Inquiry closed successfully:', data);
  return data;
};
