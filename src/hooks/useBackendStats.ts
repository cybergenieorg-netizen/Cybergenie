import { useState, useEffect, useCallback } from 'react';
import backendApi from '../lib/backendApi';

interface Stats {
  users_protected: number;
  threats_detected: number;
  active_threats: number;
  attacks_blocked: number;
  real_time_scans: number;
  countries_covered: number;
  satisfaction_rate: number;
  updated_at: string;
}

export const useBackendStats = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    try {
      const response = await backendApi.getStats();
      if (response.error) {
        throw new Error(response.error);
      }
      setStats(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching stats:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch stats');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Initial fetch
    fetchStats();

    // Connect to WebSocket for real-time updates
    backendApi.connectWebSocket();

    // Subscribe to stats updates
    const unsubscribe = backendApi.subscribeToChannel('stats_updated', (message) => {
      if (message.type === 'stats_updated' && message.data) {
        setStats(prev => prev ? { ...prev, ...message.data } : message.data);
      }
    });

    // Fetch stats every 30 seconds as fallback
    const interval = setInterval(fetchStats, 30000);

    return () => {
      unsubscribe();
      clearInterval(interval);
    };
  }, [fetchStats]);

  return { stats, loading, error, refetch: fetchStats };
};

export default useBackendStats;
