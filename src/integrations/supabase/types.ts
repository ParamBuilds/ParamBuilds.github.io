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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      donation_settings: {
        Row: {
          bank_details: string | null
          enabled: boolean | null
          gst_number: string | null
          id: string
          org_address: string | null
          pan_number: string | null
          qr_image_url: string | null
          updated_at: string | null
          upi_id: string | null
        }
        Insert: {
          bank_details?: string | null
          enabled?: boolean | null
          gst_number?: string | null
          id?: string
          org_address?: string | null
          pan_number?: string | null
          qr_image_url?: string | null
          updated_at?: string | null
          upi_id?: string | null
        }
        Update: {
          bank_details?: string | null
          enabled?: boolean | null
          gst_number?: string | null
          id?: string
          org_address?: string | null
          pan_number?: string | null
          qr_image_url?: string | null
          updated_at?: string | null
          upi_id?: string | null
        }
        Relationships: []
      }
      registrations: {
        Row: {
          aadhaar_number: string | null
          aadhaar_photo_url: string | null
          account_holder_name: string | null
          account_number: string | null
          admin_notes: string | null
          application_id: string
          approval_status: Database["public"]["Enums"]["approval_status"] | null
          bank_name: string | null
          branch_name: string | null
          confirmed: boolean | null
          created_at: string
          donation_amount: number | null
          donation_enabled: boolean | null
          donation_status: Database["public"]["Enums"]["donation_status"] | null
          education_qualification:
            | Database["public"]["Enums"]["education_qualification"]
            | null
          email: string | null
          field_occupation: string | null
          full_name: string
          gst_receipt_url: string | null
          id: string
          id_card_url: string | null
          ifsc_code: string | null
          latitude: number | null
          location_link: string | null
          longitude: number | null
          marital_status: Database["public"]["Enums"]["marital_status"]
          number_of_children: number | null
          number_of_vehicles: number | null
          organization_name: string | null
          owns_vehicle: boolean | null
          payment_proof_url: string | null
          perm_city: string | null
          perm_district: string | null
          perm_house_no: string | null
          perm_pincode: string | null
          perm_state: string | null
          perm_street: string | null
          phone: string | null
          photo_url: string | null
          present_city: string | null
          present_district: string | null
          present_house_no: string | null
          present_pincode: string | null
          present_state: string | null
          present_street: string | null
          same_as_permanent: boolean | null
          updated_at: string
          vehicle_registration_numbers: string[] | null
          vehicle_types: Database["public"]["Enums"]["vehicle_type"][] | null
          years_of_experience: number | null
        }
        Insert: {
          aadhaar_number?: string | null
          aadhaar_photo_url?: string | null
          account_holder_name?: string | null
          account_number?: string | null
          admin_notes?: string | null
          application_id?: string
          approval_status?:
            | Database["public"]["Enums"]["approval_status"]
            | null
          bank_name?: string | null
          branch_name?: string | null
          confirmed?: boolean | null
          created_at?: string
          donation_amount?: number | null
          donation_enabled?: boolean | null
          donation_status?:
            | Database["public"]["Enums"]["donation_status"]
            | null
          education_qualification?:
            | Database["public"]["Enums"]["education_qualification"]
            | null
          email?: string | null
          field_occupation?: string | null
          full_name: string
          gst_receipt_url?: string | null
          id?: string
          id_card_url?: string | null
          ifsc_code?: string | null
          latitude?: number | null
          location_link?: string | null
          longitude?: number | null
          marital_status?: Database["public"]["Enums"]["marital_status"]
          number_of_children?: number | null
          number_of_vehicles?: number | null
          organization_name?: string | null
          owns_vehicle?: boolean | null
          payment_proof_url?: string | null
          perm_city?: string | null
          perm_district?: string | null
          perm_house_no?: string | null
          perm_pincode?: string | null
          perm_state?: string | null
          perm_street?: string | null
          phone?: string | null
          photo_url?: string | null
          present_city?: string | null
          present_district?: string | null
          present_house_no?: string | null
          present_pincode?: string | null
          present_state?: string | null
          present_street?: string | null
          same_as_permanent?: boolean | null
          updated_at?: string
          vehicle_registration_numbers?: string[] | null
          vehicle_types?: Database["public"]["Enums"]["vehicle_type"][] | null
          years_of_experience?: number | null
        }
        Update: {
          aadhaar_number?: string | null
          aadhaar_photo_url?: string | null
          account_holder_name?: string | null
          account_number?: string | null
          admin_notes?: string | null
          application_id?: string
          approval_status?:
            | Database["public"]["Enums"]["approval_status"]
            | null
          bank_name?: string | null
          branch_name?: string | null
          confirmed?: boolean | null
          created_at?: string
          donation_amount?: number | null
          donation_enabled?: boolean | null
          donation_status?:
            | Database["public"]["Enums"]["donation_status"]
            | null
          education_qualification?:
            | Database["public"]["Enums"]["education_qualification"]
            | null
          email?: string | null
          field_occupation?: string | null
          full_name?: string
          gst_receipt_url?: string | null
          id?: string
          id_card_url?: string | null
          ifsc_code?: string | null
          latitude?: number | null
          location_link?: string | null
          longitude?: number | null
          marital_status?: Database["public"]["Enums"]["marital_status"]
          number_of_children?: number | null
          number_of_vehicles?: number | null
          organization_name?: string | null
          owns_vehicle?: boolean | null
          payment_proof_url?: string | null
          perm_city?: string | null
          perm_district?: string | null
          perm_house_no?: string | null
          perm_pincode?: string | null
          perm_state?: string | null
          perm_street?: string | null
          phone?: string | null
          photo_url?: string | null
          present_city?: string | null
          present_district?: string | null
          present_house_no?: string | null
          present_pincode?: string | null
          present_state?: string | null
          present_street?: string | null
          same_as_permanent?: boolean | null
          updated_at?: string
          vehicle_registration_numbers?: string[] | null
          vehicle_types?: Database["public"]["Enums"]["vehicle_type"][] | null
          years_of_experience?: number | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "viewer"
      approval_status: "pending" | "approved" | "rejected"
      donation_status: "disabled" | "pending" | "verified" | "failed"
      education_qualification:
        | "below_10th"
        | "10th"
        | "12th"
        | "diploma"
        | "graduate"
        | "post_graduate"
        | "other"
      marital_status: "married" | "unmarried"
      vehicle_type:
        | "two_wheeler"
        | "four_wheeler"
        | "commercial"
        | "tractor"
        | "other"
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
    Enums: {
      app_role: ["admin", "viewer"],
      approval_status: ["pending", "approved", "rejected"],
      donation_status: ["disabled", "pending", "verified", "failed"],
      education_qualification: [
        "below_10th",
        "10th",
        "12th",
        "diploma",
        "graduate",
        "post_graduate",
        "other",
      ],
      marital_status: ["married", "unmarried"],
      vehicle_type: [
        "two_wheeler",
        "four_wheeler",
        "commercial",
        "tractor",
        "other",
      ],
    },
  },
} as const
