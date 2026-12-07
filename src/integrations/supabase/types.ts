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
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      branches: {
        Row: {
          active_loans: number | null
          created_at: string | null
          id: string
          location: string
          name: string
          organization_id: string
          staff_count: number | null
          total_portfolio: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          active_loans?: number | null
          created_at?: string | null
          id?: string
          location: string
          name: string
          organization_id: string
          staff_count?: number | null
          total_portfolio?: number | null
          updated_at?: string | null
        }
        Update: {
          active_loans?: number | null
          created_at?: string | null
          id?: string
          location?: string
          name?: string
          organization_id?: string
          staff_count?: number | null
          total_portfolio?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "branches_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      client_account_transactions: {
        Row: {
          amount: number
          client_account_id: string
          created_at: string
          created_by: string | null
          id: string
          new_balance: number
          notes: string | null
          organization_id: string
          previous_balance: number
          related_loan_id: string | null
          related_transaction_id: string | null
          transaction_type: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          client_account_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          new_balance: number
          notes?: string | null
          organization_id: string
          previous_balance: number
          related_loan_id?: string | null
          related_transaction_id?: string | null
          transaction_type: string
        }
        Update: {
          amount?: number
          client_account_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          new_balance?: number
          notes?: string | null
          organization_id?: string
          previous_balance?: number
          related_loan_id?: string | null
          related_transaction_id?: string | null
          transaction_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_account_transactions_client_account_id_fkey"
            columns: ["client_account_id"]
            isOneToOne: false
            referencedRelation: "client_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_account_transactions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_account_transactions_related_loan_id_fkey"
            columns: ["related_loan_id"]
            isOneToOne: false
            referencedRelation: "loans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_account_transactions_related_transaction_id_fkey"
            columns: ["related_transaction_id"]
            isOneToOne: false
            referencedRelation: "loan_transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      client_accounts: {
        Row: {
          balance: number
          client_id: string
          created_at: string
          id: string
          organization_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          balance?: number
          client_id: string
          created_at?: string
          id?: string
          organization_id: string
          updated_at?: string
        }
        Update: {
          balance?: number
          client_id?: string
          created_at?: string
          id?: string
          organization_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_accounts_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: true
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_accounts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      client_documents: {
        Row: {
          client_id: string
          created_at: string
          document_name: string
          document_type: string
          file_path: string
          id: string
          organization_id: string
          updated_at: string
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          document_name: string
          document_type: string
          file_path: string
          id?: string
          organization_id: string
          updated_at?: string
          uploaded_by: string
        }
        Update: {
          client_id?: string
          created_at?: string
          document_name?: string
          document_type?: string
          file_path?: string
          id?: string
          organization_id?: string
          updated_at?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_documents_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      client_referees: {
        Row: {
          client_id: string
          created_at: string
          id: string
          name: string
          organization_id: string
          phone: string
          relationship: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          name: string
          organization_id: string
          phone: string
          relationship: string
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          name?: string
          organization_id?: string
          phone?: string
          relationship?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_referees_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          address: string | null
          branch_id: string | null
          business_photo_url: string | null
          city: string | null
          client_number: string | null
          created_at: string | null
          date_of_birth: string | null
          email: string | null
          employment_status: string | null
          first_name: string
          gender: string | null
          id: string
          id_number: string
          id_photo_back_url: string | null
          id_photo_front_url: string | null
          last_name: string
          loan_officer_id: string | null
          marital_status: string | null
          monthly_income: number | null
          occupation: string | null
          organization_id: string
          phone: string
          photo_url: string | null
          region: string | null
          registration_date: string | null
          status: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          branch_id?: string | null
          business_photo_url?: string | null
          city?: string | null
          client_number?: string | null
          created_at?: string | null
          date_of_birth?: string | null
          email?: string | null
          employment_status?: string | null
          first_name: string
          gender?: string | null
          id?: string
          id_number: string
          id_photo_back_url?: string | null
          id_photo_front_url?: string | null
          last_name: string
          loan_officer_id?: string | null
          marital_status?: string | null
          monthly_income?: number | null
          occupation?: string | null
          organization_id: string
          phone: string
          photo_url?: string | null
          region?: string | null
          registration_date?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          address?: string | null
          branch_id?: string | null
          business_photo_url?: string | null
          city?: string | null
          client_number?: string | null
          created_at?: string | null
          date_of_birth?: string | null
          email?: string | null
          employment_status?: string | null
          first_name?: string
          gender?: string | null
          id?: string
          id_number?: string
          id_photo_back_url?: string | null
          id_photo_front_url?: string | null
          last_name?: string
          loan_officer_id?: string | null
          marital_status?: string | null
          monthly_income?: number | null
          occupation?: string | null
          organization_id?: string
          phone?: string
          photo_url?: string | null
          region?: string | null
          registration_date?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clients_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clients_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      loan_documents: {
        Row: {
          created_at: string
          document_type: string
          file_path: string
          id: string
          loan_id: string
          name: string
          organization_id: string
          updated_at: string
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_type: string
          file_path: string
          id?: string
          loan_id: string
          name: string
          organization_id: string
          updated_at?: string
          uploaded_by: string
        }
        Update: {
          created_at?: string
          document_type?: string
          file_path?: string
          id?: string
          loan_id?: string
          name?: string
          organization_id?: string
          updated_at?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "loan_documents_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      loan_portfolio_analysis: {
        Row: {
          amount_at_risk: number
          current_percentage: number
          date: string
          id: string
          organization_id: string
          par_1_30_percentage: number
          par_31_60_percentage: number
          par_61_90_percentage: number
          par_90_plus_percentage: number
          total_portfolio: number
        }
        ComputedFields: never
        Insert: {
          amount_at_risk: number
          current_percentage: number
          date: string
          id?: string
          organization_id: string
          par_1_30_percentage: number
          par_31_60_percentage: number
          par_61_90_percentage: number
          par_90_plus_percentage: number
          total_portfolio: number
        }
        Update: {
          amount_at_risk?: number
          current_percentage?: number
          date?: string
          id?: string
          organization_id?: string
          par_1_30_percentage?: number
          par_31_60_percentage?: number
          par_61_90_percentage?: number
          par_90_plus_percentage?: number
          total_portfolio?: number
        }
        Relationships: [
          {
            foreignKeyName: "loan_portfolio_analysis_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      loan_products: {
        Row: {
          amount_max: number
          amount_min: number
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          interest_method: string
          interest_rate: number
          name: string
          organization_id: string
          status: string
          term_max: number
          term_min: number
          term_unit: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_max: number
          amount_min: number
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          interest_method?: string
          interest_rate: number
          name: string
          organization_id: string
          status?: string
          term_max: number
          term_min: number
          term_unit: string
          updated_at?: string
        }
        Update: {
          amount_max?: number
          amount_min?: number
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          interest_method?: string
          interest_rate?: number
          name?: string
          organization_id?: string
          status?: string
          term_max?: number
          term_min?: number
          term_unit?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "loan_products_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      loan_schedule: {
        Row: {
          amount_paid: number | null
          created_at: string
          due_date: string
          id: string
          interest_due: number
          loan_id: string
          organization_id: string
          principal_due: number
          status: string
          total_due: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number | null
          created_at?: string
          due_date: string
          id?: string
          interest_due: number
          loan_id: string
          organization_id: string
          principal_due: number
          status?: string
          total_due: number
          updated_at?: string
        }
        Update: {
          amount_paid?: number | null
          created_at?: string
          due_date?: string
          id?: string
          interest_due?: number
          loan_id?: string
          organization_id?: string
          principal_due?: number
          status?: string
          total_due?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_loan_schedule_loan_id"
            columns: ["loan_id"]
            isOneToOne: false
            referencedRelation: "loans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "loan_schedule_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      loan_transactions: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          id: string
          is_reverted: boolean
          loan_id: string
          notes: string | null
          organization_id: string
          payment_method: string | null
          receipt_number: string | null
          reversal_reason: string | null
          reverted_at: string | null
          reverted_by: string | null
          transaction_date: string
          transaction_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          id?: string
          is_reverted?: boolean
          loan_id: string
          notes?: string | null
          organization_id: string
          payment_method?: string | null
          receipt_number?: string | null
          reversal_reason?: string | null
          reverted_at?: string | null
          reverted_by?: string | null
          transaction_date?: string
          transaction_type: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          id?: string
          is_reverted?: boolean
          loan_id?: string
          notes?: string | null
          organization_id?: string
          payment_method?: string | null
          receipt_number?: string | null
          reversal_reason?: string | null
          reverted_at?: string | null
          reverted_by?: string | null
          transaction_date?: string
          transaction_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "loan_transactions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      loans: {
        Row: {
          abandon_reason: string | null
          amount: number
          balance: number
          business_address: string | null
          business_category: string | null
          client: string
          created_at: string | null
          date: string
          frequency: string | null
          id: string
          interest_method: string
          interest_rate: number | null
          loan_number: string | null
          loan_officer_id: string | null
          organization_id: string
          status: string
          term_months: number | null
          type: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          abandon_reason?: string | null
          amount: number
          balance: number
          business_address?: string | null
          business_category?: string | null
          client: string
          created_at?: string | null
          date?: string
          frequency?: string | null
          id?: string
          interest_method?: string
          interest_rate?: number | null
          loan_number?: string | null
          loan_officer_id?: string | null
          organization_id: string
          status: string
          term_months?: number | null
          type: string
          updated_at?: string | null
        }
        Update: {
          abandon_reason?: string | null
          amount?: number
          balance?: number
          business_address?: string | null
          business_category?: string | null
          client?: string
          created_at?: string | null
          date?: string
          frequency?: string | null
          id?: string
          interest_method?: string
          interest_rate?: number | null
          loan_number?: string | null
          loan_officer_id?: string | null
          organization_id?: string
          status?: string
          term_months?: number | null
          type?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "loans_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      migration_jobs: {
        Row: {
          completed_at: string | null
          created_at: string
          created_by: string
          data_type: string
          error_summary: Json | null
          failed_records: number | null
          id: string
          is_scheduled: boolean
          job_name: string
          mapping_config: Json | null
          organization_id: string | null
          processed_records: number | null
          schedule_frequency: string | null
          source_file_name: string
          source_file_path: string
          started_at: string | null
          status: string
          successful_records: number | null
          total_records: number | null
          updated_at: string
          validation_results: Json | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          created_by: string
          data_type: string
          error_summary?: Json | null
          failed_records?: number | null
          id?: string
          is_scheduled?: boolean
          job_name: string
          mapping_config?: Json | null
          organization_id?: string | null
          processed_records?: number | null
          schedule_frequency?: string | null
          source_file_name: string
          source_file_path: string
          started_at?: string | null
          status?: string
          successful_records?: number | null
          total_records?: number | null
          updated_at?: string
          validation_results?: Json | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          created_by?: string
          data_type?: string
          error_summary?: Json | null
          failed_records?: number | null
          id?: string
          is_scheduled?: boolean
          job_name?: string
          mapping_config?: Json | null
          organization_id?: string | null
          processed_records?: number | null
          schedule_frequency?: string | null
          source_file_name?: string
          source_file_path?: string
          started_at?: string | null
          status?: string
          successful_records?: number | null
          total_records?: number | null
          updated_at?: string
          validation_results?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "migration_jobs_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      mpesa_transactions: {
        Row: {
          bill_ref_number: string | null
          business_short_code: string
          created_at: string
          error_message: string | null
          first_name: string | null
          id: string
          invoice_number: string | null
          last_name: string | null
          loan_transaction_id: string | null
          matched_client_id: string | null
          matched_loan_id: string | null
          middle_name: string | null
          msisdn: string
          org_account_balance: number | null
          organization_id: string | null
          payment_applied: boolean
          status: string
          third_party_trans_id: string | null
          trans_amount: number
          trans_id: string
          trans_time: string
          transaction_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bill_ref_number?: string | null
          business_short_code: string
          created_at?: string
          error_message?: string | null
          first_name?: string | null
          id?: string
          invoice_number?: string | null
          last_name?: string | null
          loan_transaction_id?: string | null
          matched_client_id?: string | null
          matched_loan_id?: string | null
          middle_name?: string | null
          msisdn: string
          org_account_balance?: number | null
          organization_id?: string | null
          payment_applied?: boolean
          status?: string
          third_party_trans_id?: string | null
          trans_amount: number
          trans_id: string
          trans_time: string
          transaction_type: string
          updated_at?: string
        }
        Update: {
          bill_ref_number?: string | null
          business_short_code?: string
          created_at?: string
          error_message?: string | null
          first_name?: string | null
          id?: string
          invoice_number?: string | null
          last_name?: string | null
          loan_transaction_id?: string | null
          matched_client_id?: string | null
          matched_loan_id?: string | null
          middle_name?: string | null
          msisdn?: string
          org_account_balance?: number | null
          organization_id?: string | null
          payment_applied?: boolean
          status?: string
          third_party_trans_id?: string | null
          trans_amount?: number
          trans_id?: string
          trans_time?: string
          transaction_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "mpesa_transactions_loan_transaction_id_fkey"
            columns: ["loan_transaction_id"]
            isOneToOne: false
            referencedRelation: "loan_transactions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mpesa_transactions_matched_client_id_fkey"
            columns: ["matched_client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mpesa_transactions_matched_loan_id_fkey"
            columns: ["matched_loan_id"]
            isOneToOne: false
            referencedRelation: "loans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mpesa_transactions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          created_at: string
          id: string
          name: string
          subdomain: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          subdomain: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          subdomain?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          branch_id: string | null
          created_at: string | null
          first_name: string | null
          id: string
          last_name: string | null
          organization_id: string | null
          updated_at: string | null
          username: string | null
        }
        ComputedFields: never
        Insert: {
          branch_id?: string | null
          created_at?: string | null
          first_name?: string | null
          id: string
          last_name?: string | null
          organization_id?: string | null
          updated_at?: string | null
          username?: string | null
        }
        Update: {
          branch_id?: string | null
          created_at?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          organization_id?: string | null
          updated_at?: string | null
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_approvals: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          id: string
          rejection_reason: string | null
          status: Database["public"]["Enums"]["approval_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          id?: string
          rejection_reason?: string | null
          status?: Database["public"]["Enums"]["approval_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          id?: string
          rejection_reason?: string | null
          status?: Database["public"]["Enums"]["approval_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          organization_id: string | null
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          organization_id?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          organization_id?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      approve_user:
        | { Args: { target_user_id: string }; Returns: undefined }
        | {
            Args: {
              assigned_role: Database["public"]["Enums"]["user_role"]
              target_user_id: string
            }
            Returns: undefined
          }
        | {
            Args: {
              assigned_branch_id: string
              assigned_role: Database["public"]["Enums"]["user_role"]
              target_user_id: string
            }
            Returns: undefined
          }
      calculate_outstanding_balance: {
        Args: { p_loan_id: string }
        Returns: number
      }
      deactivate_user: {
        Args: { reason?: string; target_user_id: string }
        Returns: undefined
      }
      generate_client_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_loan_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_loan_schedule: {
        Args: {
          p_amount: number
          p_frequency: string
          p_interest_rate: number
          p_loan_id: string
          p_start_date: string
          p_term_months: number
        }
        Returns: undefined
      }
      get_user_branch_id: { Args: { _user_id: string }; Returns: string }
      get_user_email: { Args: { user_id_input: string }; Returns: string }
      get_user_organization_id: { Args: { _user_id: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["user_role"]
          _user_id: string
        }
        Returns: boolean
      }
      reject_user: {
        Args: { reason?: string; target_user_id: string }
        Returns: undefined
      }
      storage_client_object_in_org: {
        Args: { object_name: string }
        Returns: boolean
      }
      storage_loan_object_in_org: {
        Args: { object_name: string }
        Returns: boolean
      }
      update_loan_status: { Args: { p_loan_id: string }; Returns: undefined }
    }
    Enums: {
      approval_status: "pending" | "approved" | "rejected" | "deactivated"
      user_role: "admin" | "loan_officer" | "data_entry"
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
    Enums: {
      approval_status: ["pending", "approved", "rejected", "deactivated"],
      user_role: ["admin", "loan_officer", "data_entry"],
    },
  },
} as const
