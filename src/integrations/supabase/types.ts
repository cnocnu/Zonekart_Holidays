export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instanciate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3 (519615d)"
  }
  public: {
    Tables: {
      admin_comments: {
        Row: {
          booking_id: string | null
          comment_text: string
          created_at: string
          id: string
          inquiry_id: string | null
          updated_at: string
        }
        Insert: {
          booking_id?: string | null
          comment_text: string
          created_at?: string
          id?: string
          inquiry_id?: string | null
          updated_at?: string
        }
        Update: {
          booking_id?: string | null
          comment_text?: string
          created_at?: string
          id?: string
          inquiry_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_comments_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "group_bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_comments_inquiry_id_fkey"
            columns: ["inquiry_id"]
            isOneToOne: false
            referencedRelation: "inquiries"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          content: string
          created_at: string | null
          id: string
          metadata: Json | null
          role: string
          session_id: string | null
        }
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          metadata?: Json | null
          role: string
          session_id?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          metadata?: Json | null
          role?: string
          session_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "chat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_sessions: {
        Row: {
          created_at: string | null
          id: string
          is_active: boolean | null
          session_name: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          session_name?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          session_name?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      comments: {
        Row: {
          author_id: string | null
          content: string
          created_at: string | null
          id: string
          sentiment_label: string | null
          sentiment_score: number | null
          updated_at: string | null
          user_story_id: string | null
        }
        Insert: {
          author_id?: string | null
          content: string
          created_at?: string | null
          id?: string
          sentiment_label?: string | null
          sentiment_score?: number | null
          updated_at?: string | null
          user_story_id?: string | null
        }
        Update: {
          author_id?: string | null
          content?: string
          created_at?: string | null
          id?: string
          sentiment_label?: string | null
          sentiment_score?: number | null
          updated_at?: string | null
          user_story_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "comments_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "persons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comments_user_story_id_fkey"
            columns: ["user_story_id"]
            isOneToOne: false
            referencedRelation: "user_stories"
            referencedColumns: ["id"]
          },
        ]
      }
      communications: {
        Row: {
          created_at: string | null
          id: string
          message_content: string
          platform: string | null
          receiver_id: string | null
          sender_id: string | null
          user_story_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          message_content: string
          platform?: string | null
          receiver_id?: string | null
          sender_id?: string | null
          user_story_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          message_content?: string
          platform?: string | null
          receiver_id?: string | null
          sender_id?: string | null
          user_story_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "communications_receiver_id_fkey"
            columns: ["receiver_id"]
            isOneToOne: false
            referencedRelation: "persons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communications_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "persons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communications_user_story_id_fkey"
            columns: ["user_story_id"]
            isOneToOne: false
            referencedRelation: "user_stories"
            referencedColumns: ["id"]
          },
        ]
      }
      countries: {
        Row: {
          created_at: string
          description: string
          id: string
          image_path: string
          inclusions: string[]
          name: string
          price: number
        }
        Insert: {
          created_at?: string
          description: string
          id?: string
          image_path: string
          inclusions: string[]
          name: string
          price: number
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          image_path?: string
          inclusions?: string[]
          name?: string
          price?: number
        }
        Relationships: []
      }
      customer_travel_images: {
        Row: {
          country: string
          id: string
          image_url: string
          number_of_people: number
          travel_date: string
          uploaded_at: string
        }
        Insert: {
          country: string
          id?: string
          image_url: string
          number_of_people: number
          travel_date: string
          uploaded_at?: string
        }
        Update: {
          country?: string
          id?: string
          image_url?: string
          number_of_people?: number
          travel_date?: string
          uploaded_at?: string
        }
        Relationships: []
      }
      google_reviews: {
        Row: {
          "Photo Count": string | null
          "Review Count": string | null
          "Review Summary": string | null
          "Reviewer Name": string | null
          "Time Posted": string | null
        }
        Insert: {
          "Photo Count"?: string | null
          "Review Count"?: string | null
          "Review Summary"?: string | null
          "Reviewer Name"?: string | null
          "Time Posted"?: string | null
        }
        Update: {
          "Photo Count"?: string | null
          "Review Count"?: string | null
          "Review Summary"?: string | null
          "Reviewer Name"?: string | null
          "Time Posted"?: string | null
        }
        Relationships: []
      }
      group_bookings: {
        Row: {
          city_of_origin: string | null
          created_at: string
          destination: string
          email: string
          full_name: string
          group_type: string | null
          id: string
          num_adults: number | null
          num_children: number | null
          num_people: number | null
          num_rooms: number | null
          phone: string | null
          preferred_month: string | null
          travel_date: string | null
          travel_duration: string | null
        }
        Insert: {
          city_of_origin?: string | null
          created_at?: string
          destination: string
          email: string
          full_name: string
          group_type?: string | null
          id?: string
          num_adults?: number | null
          num_children?: number | null
          num_people?: number | null
          num_rooms?: number | null
          phone?: string | null
          preferred_month?: string | null
          travel_date?: string | null
          travel_duration?: string | null
        }
        Update: {
          city_of_origin?: string | null
          created_at?: string
          destination?: string
          email?: string
          full_name?: string
          group_type?: string | null
          id?: string
          num_adults?: number | null
          num_children?: number | null
          num_people?: number | null
          num_rooms?: number | null
          phone?: string | null
          preferred_month?: string | null
          travel_date?: string | null
          travel_duration?: string | null
        }
        Relationships: []
      }
      inquiries: {
        Row: {
          created_at: string
          email: string
          id: string
          interested_package: string
          message: string | null
          name: string
          phone_number: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          interested_package: string
          message?: string | null
          name: string
          phone_number: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          interested_package?: string
          message?: string | null
          name?: string
          phone_number?: string
        }
        Relationships: []
      }
      persons: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          email: string | null
          id: string
          is_active: boolean | null
          linkedin_url: string | null
          name: string
          role: string | null
          team_id: string | null
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean | null
          linkedin_url?: string | null
          name: string
          role?: string | null
          team_id?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean | null
          linkedin_url?: string | null
          name?: string
          role?: string | null
          team_id?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      pull_request_changes: {
        Row: {
          change_type: string | null
          created_at: string | null
          file_path: string
          id: string
          lines_added: number | null
          lines_deleted: number | null
          pull_request_id: string | null
        }
        Insert: {
          change_type?: string | null
          created_at?: string | null
          file_path: string
          id?: string
          lines_added?: number | null
          lines_deleted?: number | null
          pull_request_id?: string | null
        }
        Update: {
          change_type?: string | null
          created_at?: string | null
          file_path?: string
          id?: string
          lines_added?: number | null
          lines_deleted?: number | null
          pull_request_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pull_request_changes_pull_request_id_fkey"
            columns: ["pull_request_id"]
            isOneToOne: false
            referencedRelation: "pull_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      pull_requests: {
        Row: {
          author_id: string | null
          completed_date: string | null
          created_at: string | null
          created_date: string | null
          description: string | null
          files_changed: number | null
          id: string
          lines_added: number | null
          lines_deleted: number | null
          repository: string | null
          source_branch: string | null
          status: string | null
          target_branch: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          author_id?: string | null
          completed_date?: string | null
          created_at?: string | null
          created_date?: string | null
          description?: string | null
          files_changed?: number | null
          id?: string
          lines_added?: number | null
          lines_deleted?: number | null
          repository?: string | null
          source_branch?: string | null
          status?: string | null
          target_branch?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          author_id?: string | null
          completed_date?: string | null
          created_at?: string | null
          created_date?: string | null
          description?: string | null
          files_changed?: number | null
          id?: string
          lines_added?: number | null
          lines_deleted?: number | null
          repository?: string | null
          source_branch?: string | null
          status?: string | null
          target_branch?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pull_requests_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "persons"
            referencedColumns: ["id"]
          },
        ]
      }
      sprints: {
        Row: {
          created_at: string | null
          end_date: string
          goal: string | null
          id: string
          name: string
          start_date: string
          status: string | null
          team_id: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          end_date: string
          goal?: string | null
          id?: string
          name: string
          start_date: string
          status?: string | null
          team_id?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          end_date?: string
          goal?: string | null
          id?: string
          name?: string
          start_date?: string
          status?: string | null
          team_id?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      story_relations: {
        Row: {
          created_at: string | null
          id: string
          relation_type: string | null
          source_story_id: string | null
          target_story_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          relation_type?: string | null
          source_story_id?: string | null
          target_story_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          relation_type?: string | null
          source_story_id?: string | null
          target_story_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "story_relations_source_story_id_fkey"
            columns: ["source_story_id"]
            isOneToOne: false
            referencedRelation: "user_stories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "story_relations_target_story_id_fkey"
            columns: ["target_story_id"]
            isOneToOne: false
            referencedRelation: "user_stories"
            referencedColumns: ["id"]
          },
        ]
      }
      tour_packages: {
        Row: {
          created_at: string
          description: string | null
          destination: string
          duration_nights: string
          id: number
          image: string
          min_pax: number
          package_name: string
          price_in_inr: number
          travel_dates: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          destination: string
          duration_nights: string
          id?: number
          image: string
          min_pax: number
          package_name: string
          price_in_inr: number
          travel_dates: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          destination?: string
          duration_nights?: string
          id?: number
          image?: string
          min_pax?: number
          package_name?: string
          price_in_inr?: number
          travel_dates?: string
          updated_at?: string
        }
        Relationships: []
      }
      travel_requests: {
        Row: {
          budget_range: string | null
          created_at: string | null
          departure_city: string | null
          destination: string | null
          flight_results: Json | null
          hotel_results: Json | null
          id: string
          itinerary: Json | null
          preferences: Json | null
          session_id: string | null
          status: string | null
          travel_dates: Json | null
          travelers_count: number | null
          updated_at: string | null
        }
        Insert: {
          budget_range?: string | null
          created_at?: string | null
          departure_city?: string | null
          destination?: string | null
          flight_results?: Json | null
          hotel_results?: Json | null
          id?: string
          itinerary?: Json | null
          preferences?: Json | null
          session_id?: string | null
          status?: string | null
          travel_dates?: Json | null
          travelers_count?: number | null
          updated_at?: string | null
        }
        Update: {
          budget_range?: string | null
          created_at?: string | null
          departure_city?: string | null
          destination?: string | null
          flight_results?: Json | null
          hotel_results?: Json | null
          id?: string
          itinerary?: Json | null
          preferences?: Json | null
          session_id?: string | null
          status?: string | null
          travel_dates?: Json | null
          travelers_count?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "travel_requests_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "chat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      user_preferences: {
        Row: {
          accessibility_needs: string[] | null
          accommodation_type: string[] | null
          activities: Json | null
          budget_preference: string | null
          created_at: string | null
          dietary_restrictions: string[] | null
          id: string
          travel_style: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          accessibility_needs?: string[] | null
          accommodation_type?: string[] | null
          activities?: Json | null
          budget_preference?: string | null
          created_at?: string | null
          dietary_restrictions?: string[] | null
          id?: string
          travel_style?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          accessibility_needs?: string[] | null
          accommodation_type?: string[] | null
          activities?: Json | null
          budget_preference?: string | null
          created_at?: string | null
          dietary_restrictions?: string[] | null
          id?: string
          travel_style?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_stories: {
        Row: {
          area_path: string | null
          assigned_to: string | null
          completed_date: string | null
          created_at: string | null
          created_date: string | null
          description: string | null
          id: string
          iteration_path: string | null
          priority: string | null
          sprint_id: string | null
          state: string | null
          story_points: number | null
          title: string
          updated_at: string | null
          work_item_type: string | null
        }
        Insert: {
          area_path?: string | null
          assigned_to?: string | null
          completed_date?: string | null
          created_at?: string | null
          created_date?: string | null
          description?: string | null
          id?: string
          iteration_path?: string | null
          priority?: string | null
          sprint_id?: string | null
          state?: string | null
          story_points?: number | null
          title: string
          updated_at?: string | null
          work_item_type?: string | null
        }
        Update: {
          area_path?: string | null
          assigned_to?: string | null
          completed_date?: string | null
          created_at?: string | null
          created_date?: string | null
          description?: string | null
          id?: string
          iteration_path?: string | null
          priority?: string | null
          sprint_id?: string | null
          state?: string | null
          story_points?: number | null
          title?: string
          updated_at?: string | null
          work_item_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_stories_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "persons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_stories_sprint_id_fkey"
            columns: ["sprint_id"]
            isOneToOne: false
            referencedRelation: "sprints"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      gtrgm_compress: {
        Args: { "": unknown }
        Returns: unknown
      }
      gtrgm_decompress: {
        Args: { "": unknown }
        Returns: unknown
      }
      gtrgm_in: {
        Args: { "": unknown }
        Returns: unknown
      }
      gtrgm_options: {
        Args: { "": unknown }
        Returns: undefined
      }
      gtrgm_out: {
        Args: { "": unknown }
        Returns: unknown
      }
      set_limit: {
        Args: { "": number }
        Returns: number
      }
      show_limit: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      show_trgm: {
        Args: { "": string }
        Returns: string[]
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
