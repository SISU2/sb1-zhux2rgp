import { create } from 'zustand'
import { supabase } from '../lib/supabase'

interface Client {
  id: string
  user_id: string
  name: string
  email: string | null
  address: string | null
  created_at: string
}

interface Invoice {
  id: string
  user_id: string
  client_id: string
  invoice_number: string
  date: string
  due_date: string | null
  total: number
  status: 'draft' | 'sent' | 'paid' | 'overdue'
  created_at: string
  client?: Client
  items?: InvoiceItem[]
}

interface InvoiceItem {
  id: string
  invoice_id: string
  description: string
  quantity: number
  unit_price: number
  total: number
  created_at: string
}

interface AppState {
  clients: Client[]
  invoices: Invoice[]
  currentInvoice: Invoice | null
  activeTab: 'dashboard' | 'clients' | 'invoices' | 'template'
  theme: 'light' | 'dark'
  showOnboarding: boolean
  
  // Actions
  setActiveTab: (tab: 'dashboard' | 'clients' | 'invoices' | 'template') => void
  setTheme: (theme: 'light' | 'dark') => void
  setShowOnboarding: (show: boolean) => void
  
  // Data loading
  loadClients: () => Promise<void>
  loadInvoices: () => Promise<void>
  loadInvoice: (id: string) => Promise<void>
  
  // Client CRUD
  createClient: (client: Omit<Client, 'id' | 'user_id' | 'created_at'>) => Promise<boolean>
  updateClient: (id: string, updates: Partial<Client>) => Promise<boolean>
  deleteClient: (id: string) => Promise<boolean>
  
  // Invoice CRUD
  createInvoice: (invoice: Omit<Invoice, 'id' | 'user_id' | 'created_at' | 'total'>) => Promise<string | null>
  updateInvoice: (id: string, updates: Partial<Invoice>) => Promise<boolean>
  deleteInvoice: (id: string) => Promise<boolean>
  
  // Invoice items
  addInvoiceItem: (invoiceId: string, item: Omit<InvoiceItem, 'id' | 'invoice_id' | 'created_at' | 'total'>) => Promise<boolean>
  updateInvoiceItem: (id: string, updates: Partial<InvoiceItem>) => Promise<boolean>
  deleteInvoiceItem: (id: string) => Promise<boolean>
}

export const useAppStore = create<AppState>((set, get) => ({
  clients: [],
  invoices: [],
  currentInvoice: null,
  activeTab: 'dashboard',
  theme: 'light',
  showOnboarding: false,

  setActiveTab: (tab) => set({ activeTab: tab }),
  setTheme: (theme) => {
    set({ theme })
    // DOM wird über useEffect in App.tsx aktualisiert
  },
  setShowOnboarding: (show) => set({ showOnboarding: show }),

  loadClients: async () => {
    const { data } = await supabase
      .from('clients')
      .select('*')
      .order('created_at', { ascending: false })

    if (data) {
      set({ clients: data })
    }
  },

  loadInvoices: async () => {
    const { data } = await supabase
      .from('invoices')
      .select(`
        *,
        client:clients(*)
      `)
      .order('created_at', { ascending: false })

    if (data) {
      set({ invoices: data })
    }
  },

  loadInvoice: async (id) => {
    const { data } = await supabase
      .from('invoices')
      .select(`
        *,
        client:clients(*),
        items:invoice_items(*)
      `)
      .eq('id', id)
      .single()

    if (data) {
      set({ currentInvoice: data })
    }
  },

  createClient: async (client) => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return false

    const { error } = await supabase
      .from('clients')
      .insert({
        ...client,
        user_id: user.id
      })

    if (!error) {
      get().loadClients()
      return true
    }
    return false
  },

  updateClient: async (id, updates) => {
    const { error } = await supabase
      .from('clients')
      .update(updates)
      .eq('id', id)

    if (!error) {
      get().loadClients()
      return true
    }
    return false
  },

  deleteClient: async (id) => {
    const { error } = await supabase
      .from('clients')
      .delete()
      .eq('id', id)

    if (!error) {
      get().loadClients()
      return true
    }
    return false
  },

  createInvoice: async (invoice) => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null

    const { data, error } = await supabase
      .from('invoices')
      .insert({
        ...invoice,
        user_id: user.id
      })
      .select()
      .single()

    if (data && !error) {
      get().loadInvoices()
      return data.id
    }
    return null
  },

  updateInvoice: async (id, updates) => {
    const { error } = await supabase
      .from('invoices')
      .update(updates)
      .eq('id', id)

    if (!error) {
      get().loadInvoices()
      return true
    }
    return false
  },

  deleteInvoice: async (id) => {
    const { error } = await supabase
      .from('invoices')
      .delete()
      .eq('id', id)

    if (!error) {
      get().loadInvoices()
      return true
    }
    return false
  },

  addInvoiceItem: async (invoiceId, item) => {
    const total = item.quantity * item.unit_price

    const { error } = await supabase
      .from('invoice_items')
      .insert({
        ...item,
        invoice_id: invoiceId,
        total
      })

    if (!error) {
      get().loadInvoice(invoiceId)
      return true
    }
    return false
  },

  updateInvoiceItem: async (id, updates) => {
    if (updates.quantity !== undefined || updates.unit_price !== undefined) {
      const { data: item } = await supabase
        .from('invoice_items')
        .select('quantity, unit_price')
        .eq('id', id)
        .single()

      if (item) {
        const quantity = updates.quantity ?? item.quantity
        const unit_price = updates.unit_price ?? item.unit_price
        updates.total = quantity * unit_price
      }
    }

    const { error } = await supabase
      .from('invoice_items')
      .update(updates)
      .eq('id', id)

    if (!error) {
      const { data: item } = await supabase
        .from('invoice_items')
        .select('invoice_id')
        .eq('id', id)
        .single()

      if (item) {
        get().loadInvoice(item.invoice_id)
      }
      return true
    }
    return false
  },

  deleteInvoiceItem: async (id) => {
    const { data: item } = await supabase
      .from('invoice_items')
      .select('invoice_id')
      .eq('id', id)
      .single()

    const { error } = await supabase
      .from('invoice_items')
      .delete()
      .eq('id', id)

    if (!error && item) {
      get().loadInvoice(item.invoice_id)
      return true
    }
    return false
  },
}))