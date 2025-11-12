import { useState, useEffect, useCallback } from 'react';
import backendApi from '../lib/backendApi';

interface Threat {
  id: string;
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  source: string;
  country: string;
  description: string;
  timestamp: string;
  blocked: boolean;
}

export const useBackendThreats = (limit: number = 20) => {
  const [threats, setThreats] = useState<Threat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchThreats = useCallback(async () => {
    try {
      const response = await backendApi.getLiveThreats(limit);
      if (response.error) {
        throw new Error(response.error);
      }
      setThreats(response.data.threats || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching threats:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch threats');
    } finally {
      setLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    // Initial fetch
    fetchThreats();

    // Connect to WebSocket for real-time updates
    backendApi.connectWebSocket();

    // Subscribe to threat updates
    const unsubscribe = backendApi.subscribeToChannel('threat_detected', (message) => {
      if (message.type === 'threat_detected' && message.data) {
        setThreats(prev => [message.data, ...prev].slice(0, limit));
      }
    });

    // Fetch threats every 60 seconds as fallback
    const interval = setInterval(fetchThreats, 60000);

    return () => {
      unsubscribe();
      clearInterval(interval);
    };
  }, [fetchThreats, limit]);

  return { threats, loading, error, refetch: fetchThreats };
};

export default useBackendThreats;
