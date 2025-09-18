import { create } from 'zustand'
import { User } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'

interface AuthState {
  user: User | null
  loading: boolean
  profile: {
    id: string
    company_name: string | null
    logo_url: string | null
    onboarding_completed: boolean
    theme: 'light' | 'dark'
  } | null
  signIn: (email: string, password: string) => Promise<{ error: any }>
  signUp: (email: string, password: string, companyName: string) => Promise<{ error: any }>
  signOut: () => Promise<void>
  updateProfile: (updates: Partial<AuthState['profile']>) => Promise<void>
  initialize: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  loading: true,
  profile: null,

  signIn: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    
    if (data.user) {
      await get().loadProfile(data.user.id)
    }
    
    return { error }
  },

  signUp: async (email: string, password: string, companyName: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (data.user) {
      // Update profile with company name
      await supabase
        .from('user_profiles')
        .upsert({
          id: data.user.id,
          company_name: companyName,
          onboarding_completed: false
        })
      
      await get().loadProfile(data.user.id)
    }

    return { error }
  },

  signOut: async () => {
    await supabase.auth.signOut()
    set({ user: null, profile: null })
  },

  updateProfile: async (updates) => {
    const { user } = get()
    if (!user) return

    // Optimistically update local state first
    set(state => ({
      profile: state.profile ? { ...state.profile, ...updates } : null
    }))

    // If theme is being updated, apply it immediately to the app store
    if (updates.theme) {
      const { useAppStore } = await import('../store/app')
      useAppStore.getState().setTheme(updates.theme)
    }

    const { error } = await supabase
      .from('user_profiles')
      .upsert({
        id: user.id,
        ...updates
      })

    // If there was an error, revert the optimistic update
    if (error) {
      // Reload the profile to get the correct state
      await get().loadProfile(user.id)
    }
  },

  loadProfile: async (userId: string) => {
    const { data } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .single()

    if (data) {
      set({ profile: data })
      
      // Initialize theme in app store if it differs
      const { useAppStore } = await import('../store/app')
      const { theme, setTheme } = useAppStore.getState()
      if (data.theme && data.theme !== theme) {
        setTheme(data.theme)
      }
    }
  },

  initialize: async () => {
    const { data: { session } } = await supabase.auth.getSession()
    
    if (session?.user) {
      set({ user: session.user })
      await get().loadProfile(session.user.id)
    }
    
    set({ loading: false })

    supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        set({ user: session.user })
        await get().loadProfile(session.user.id)
      } else {
        set({ user: null, profile: null })
        // Reset theme to light when user logs out
        const { useAppStore } = await import('../store/app')
        useAppStore.getState().setTheme('light')
      }
    })
  },
}))