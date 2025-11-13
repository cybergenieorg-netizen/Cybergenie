// Supabase has been replaced with MongoDB/JWT authentication
// This file is kept for backward compatibility but all functions return empty data

const createChainableQuery = () => {
  const query: any = {
    select: () => query,
    eq: () => query,
    neq: () => query,
    gt: () => query,
    gte: () => query,
    lt: () => query,
    lte: () => query,
    like: () => query,
    ilike: () => query,
    is: () => query,
    in: () => query,
    contains: () => query,
    order: () => query,
    limit: () => query,
    single: async () => ({ data: null, error: null }),
    maybeSingle: async () => ({ data: null, error: null }),
    then: async (resolve: any) => resolve({ data: [], error: null })
  };
  return query;
};

// Stub Supabase client for backward compatibility
export const supabase = {
  auth: {
    getUser: async () => ({ data: { user: null }, error: null }),
    signOut: async () => ({ error: null }),
    signInWithPassword: async () => ({ data: { user: null, session: null }, error: null }),
    signUp: async () => ({ data: { user: null, session: null }, error: null }),
    resend: async () => ({ error: null }),
    onAuthStateChange: () => {
      return { data: { subscription: { unsubscribe: () => {} } } };
    }
  },
  from: () => ({
    select: () => createChainableQuery(),
    insert: () => ({
      select: () => createChainableQuery(),
      then: async (resolve: any) => resolve({ data: null, error: null })
    }),
    update: () => createChainableQuery(),
    delete: () => createChainableQuery(),
    upsert: () => createChainableQuery()
  }),
  channel: () => ({
    on: () => ({
      on: () => ({
        subscribe: () => ({ unsubscribe: () => {} })
      }),
      subscribe: () => ({ unsubscribe: () => {} })
    }),
    subscribe: () => ({ unsubscribe: () => {} }),
    unsubscribe: () => {}
  }),
  removeChannel: () => {}
};

// Note: All authentication and database operations should now use backendApi from './backendApi'