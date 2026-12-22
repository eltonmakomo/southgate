export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      admission_applications: {
        Row: {
          admission_term: string
          admission_year: string
          boarding_option: string | null
          child_first_name: string
          child_last_name: string
          consent: boolean
          created_at: string
          current_school: string | null
          date_of_birth: string
          email: string
          form_applying: string
          gender: string | null
          heard_from: string | null
          id: string
          message: string | null
          parent_first_name: string
          parent_last_name: string
          phone: string
          relationship: string
        }
        ComputedFields: never
        Insert: {
          admission_term: string
          admission_year: string
          boarding_option?: string | null
          child_first_name: string
          child_last_name: string
          consent?: boolean
          created_at?: string
          current_school?: string | null
          date_of_birth: string
          email: string
          form_applying: string
          gender?: string | null
          heard_from?: string | null
          id?: string
          message?: string | null
          parent_first_name: string
          parent_last_name: string
          phone: string
          relationship: string
        }
        Update: {
          admission_term?: string
          admission_year?: string
          boarding_option?: string | null
          child_first_name?: string
          child_last_name?: string
          consent?: boolean
          created_at?: string
          current_school?: string | null
          date_of_birth?: string
          email?: string
          form_applying?: string
          gender?: string | null
          heard_from?: string | null
          id?: string
          message?: string | null
          parent_first_name?: string
          parent_last_name?: string
          phone?: string
          relationship?: string
        }
        Relationships: []
      }
      career_applications: {
        Row: {
          consent: boolean
          created_at: string
          cv_path: string
          email: string
          full_name: string
          id: string
          message: string | null
          phone: string | null
          position: string
        }
        ComputedFields: never
        Insert: {
          consent?: boolean
          created_at?: string
          cv_path: string
          email: string
          full_name: string
          id?: string
          message?: string | null
          phone?: string | null
          position: string
        }
        Update: {
          consent?: boolean
          created_at?: string
          cv_path?: string
          email?: string
          full_name?: string
          id?: string
          message?: string | null
          phone?: string | null
          position?: string
        }
        Relationships: []
      }
      enquiries: {
        Row: {
          category: string
          consent: boolean
          created_at: string
          email: string
          form_level: string | null
          full_name: string
          id: string
          message: string
          phone: string | null
          student_name: string | null
        }
        ComputedFields: never
        Insert: {
          category: string
          consent?: boolean
          created_at?: string
          email: string
          form_level?: string | null
          full_name: string
          id?: string
          message: string
          phone?: string | null
          student_name?: string | null
        }
        Update: {
          category?: string
          consent?: boolean
          created_at?: string
          email?: string
          form_level?: string | null
          full_name?: string
          id?: string
          message?: string
          phone?: string | null
          student_name?: string | null
        }
        Relationships: []
      }
      newsletter_signups: {
        Row: {
          created_at: string
          email: string
          full_name: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name?: string | null
          id?: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
        }
        Relationships: []
      }
      submission_attempts: {
        Row: {
          client_key: string
          created_at: string
          id: number
          kind: string
        }
        ComputedFields: never
        Insert: {
          client_key: string
          created_at?: string
          id?: number
          kind: string
        }
        Update: {
          client_key?: string
          created_at?: string
          id?: number
          kind?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
