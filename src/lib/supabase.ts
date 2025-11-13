// Supabase has been replaced with MongoDB/JWT authentication
// This file is kept for backward compatibility but all functions are stubs

// Stub Supabase client for backward compatibility
export const supabase = {
  auth: {
    getUser: async () => ({ data: { user: null }, error: null }),
    signOut: async () => ({ error: null }),
    signInWithPassword: async () => ({ data: null, error: new Error('Use backendApi.login instead') }),
    signUp: async () => ({ data: null, error: new Error('Use backendApi.register instead') }),
    resend: async () => ({ error: new Error('Not implemented') }),
    onAuthStateChange: () => {
      return { data: { subscription: { unsubscribe: () => {} } } };
    }
  },
  from: () => ({
    select: () => ({
      eq: () => ({
        single: async () => ({ data: null, error: new Error('Use backendApi instead') })
      })
    }),
    insert: async () => ({ data: null, error: new Error('Use backendApi instead') }),
    update: async () => ({ data: null, error: new Error('Use backendApi instead') }),
    delete: async () => ({ data: null, error: new Error('Use backendApi instead') })
  }),
  channel: () => ({
    on: () => ({ subscribe: () => {} }),
    unsubscribe: () => {}
  })
};

// Note: All authentication and database operations should now use backendApi from './backendApi'