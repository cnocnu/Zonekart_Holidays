
import { supabase } from "@/integrations/supabase/client";
import { Database } from "@/integrations/supabase/types";

type AdminComment = Database['public']['Tables']['admin_comments']['Row'];
type AdminCommentInsert = Database['public']['Tables']['admin_comments']['Insert'];
type AdminCommentUpdate = Database['public']['Tables']['admin_comments']['Update'];

export const adminCommentsService = {
  async getCommentsByInquiry(inquiryId: string): Promise<AdminComment[]> {
    const { data, error } = await supabase
      .from('admin_comments')
      .select('*')
      .eq('inquiry_id', inquiryId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  async getCommentsByBooking(bookingId: string): Promise<AdminComment[]> {
    const { data, error } = await supabase
      .from('admin_comments')
      .select('*')
      .eq('booking_id', bookingId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  async createComment(comment: Omit<AdminCommentInsert, 'id' | 'created_at' | 'updated_at'>): Promise<AdminComment> {
    const { data, error } = await supabase
      .from('admin_comments')
      .insert(comment)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateComment(id: string, updates: Pick<AdminCommentUpdate, 'comment_text'>): Promise<AdminComment> {
    const { data, error } = await supabase
      .from('admin_comments')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteComment(id: string): Promise<void> {
    const { error } = await supabase
      .from('admin_comments')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
};
