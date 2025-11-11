import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

interface AppStats {
  id: string;
  users_protected: number;
  threats_detected: number;
  countries_covered: number;
  satisfaction_rate: number;
  updated_at: string;
}

export const useLiveStats = () => {
  const [stats, setStats] = useState<AppStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data, error: fetchError } = await supabase
          .from('app_stats')
          .select('*')
          .maybeSingle();

        if (fetchError) throw fetchError;
        if (data) setStats(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching stats:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch stats');
        setLoading(false);
      }
    };

    fetchStats();

    const subscription = supabase
      .from('app_stats')
      .on('*', (payload) => {
        if (payload.new) {
          setStats(payload.new as AppStats);
        }
      })
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return { stats, loading, error };
};
