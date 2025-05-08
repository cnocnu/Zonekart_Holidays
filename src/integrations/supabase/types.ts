export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      contact_messages: {
        Row: {
          email: string
          id: string
          interested_package: string
          message: string
          name: string
          phone: string
          status: string
          submission_date: string
        }
        Insert: {
          email: string
          id?: string
          interested_package: string
          message: string
          name: string
          phone: string
          status?: string
          submission_date?: string
        }
        Update: {
          email?: string
          id?: string
          interested_package?: string
          message?: string
          name?: string
          phone?: string
          status?: string
          submission_date?: string
        }
        Relationships: []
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
      inquiries: {
        Row: {
          created_at: string
          email: string
          id: string
          interested_package: string
          message: string | null
          name: string
          phone_number: string
          status: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          interested_package: string
          message?: string | null
          name: string
          phone_number: string
          status?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          interested_package?: string
          message?: string | null
          name?: string
          phone_number?: string
          status?: string | null
        }
        Relationships: []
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

type DefaultSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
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
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof Database },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
