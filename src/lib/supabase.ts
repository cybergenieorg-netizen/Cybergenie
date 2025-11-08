import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Create Supabase client with additional options
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    flowType: 'pkce'
  },
  global: {
    headers: {
      'X-Client-Info': 'supabase-js-v2',
      'X-Client-Domain': 'www.cybergenie.in'
    }
  }
});

// Handle auth state changes
supabase.auth.onAuthStateChange((event, session) => {
  if (event === 'SIGNED_OUT' || event === 'TOKEN_REFRESHED') {
    // If there's no session and we're not on the login page, redirect to login
    if (!session && !window.location.pathname.includes('/login')) {
      window.location.href = '/login';
    }
  }

  // Handle token refresh errors
  if (event === 'TOKEN_REFRESHED' && !session) {
    // Clear any existing auth data
    supabase.auth.signOut();
    
    // Redirect to login if not already there
    if (!window.location.pathname.includes('/login')) {
      window.location.href = '/login';
    }
  }
});