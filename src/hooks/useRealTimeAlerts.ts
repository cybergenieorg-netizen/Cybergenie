import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { supabase } from '../lib/supabase';
import { RootState } from '../store/store';

export interface RealTimeAlert {
  id: string;
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  data: Record<string, any>;
  acknowledged: boolean;
  created_at: string;
}

export const useRealTimeAlerts = () => {
  const [alerts, setAlerts] = useState<RealTimeAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    if (!user) return;

    const fetchAlerts = async () => {
      try {
        const { data, error } = await supabase
          .from('real_time_alerts')
          .select('*')
          .eq('user_id', user.id)
          .eq('acknowledged', false)
          .order('created_at', { ascending: false })
          .limit(10);

        if (error) throw error;
        setAlerts(data || []);
      } catch (error) {
        console.error('Error fetching alerts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();

    // Subscribe to real-time updates
    const channel = supabase
      .channel('real_time_alerts')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'real_time_alerts',
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          setAlerts(prev => [payload.new as RealTimeAlert, ...prev]);
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'real_time_alerts',
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          setAlerts(prev => 
            prev.map(alert => 
              alert.id === payload.new.id ? payload.new as RealTimeAlert : alert
            )
          );
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const acknowledgeAlert = async (alertId: string) => {
    try {
      const { error } = await supabase
        .from('real_time_alerts')
        .update({ acknowledged: true })
        .eq('id', alertId);

      if (error) throw error;

      setAlerts(prev => prev.filter(alert => alert.id !== alertId));
    } catch (error) {
      console.error('Error acknowledging alert:', error);
    }
  };

  const acknowledgeAll = async () => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('real_time_alerts')
        .update({ acknowledged: true })
        .eq('user_id', user.id)
        .eq('acknowledged', false);

      if (error) throw error;

      setAlerts([]);
    } catch (error) {
      console.error('Error acknowledging all alerts:', error);
    }
  };

  return {
    alerts,
    loading,
    acknowledgeAlert,
    acknowledgeAll,
  };
};