import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      clients: {
        Row: {
          id: string
          user_id: string
          name: string
          email: string | null
          address: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          email?: string | null
          address?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          email?: string | null
          address?: string | null
          created_at?: string
        }
      }
      invoices: {
        Row: {
          id: string
          user_id: string
          client_id: string
          invoice_number: string
          date: string
          due_date: string | null
          total: number
          status: 'draft' | 'sent' | 'paid' | 'overdue'
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          client_id: string
          invoice_number: string
          date?: string
          due_date?: string | null
          total?: number
          status?: 'draft' | 'sent' | 'paid' | 'overdue'
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          client_id?: string
          invoice_number?: string
          date?: string
          due_date?: string | null
          total?: number
          status?: 'draft' | 'sent' | 'paid' | 'overdue'
          created_at?: string
        }
      }
      invoice_items: {
        Row: {
          id: string
          invoice_id: string
          description: string
          quantity: number
          unit_price: number
          total: number
          created_at: string
        }
        Insert: {
          id?: string
          invoice_id: string
          description: string
          quantity?: number
          unit_price?: number
          total?: number
          created_at?: string
        }
        Update: {
          id?: string
          invoice_id?: string
          description?: string
          quantity?: number
          unit_price?: number
          total?: number
          created_at?: string
        }
      }
      user_profiles: {
        Row: {
          id: string
          company_name: string | null
          logo_url: string | null
          onboarding_completed: boolean
          theme: 'light' | 'dark'
          created_at: string
        }
        Insert: {
          id: string
          company_name?: string | null
          logo_url?: string | null
          onboarding_completed?: boolean
          theme?: 'light' | 'dark'
          created_at?: string
        }
        Update: {
          id?: string
          company_name?: string | null
          logo_url?: string | null
          onboarding_completed?: boolean
          theme?: 'light' | 'dark'
          created_at?: string
        }
      }
    }
  }
}