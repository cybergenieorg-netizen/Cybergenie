import { useEffect } from 'react';
import { supabase } from '../lib/supabase';

export const useLiveStatsUpdate = () => {
  useEffect(() => {
    const updateInterval = setInterval(async () => {
      try {
        const { data } = await supabase
          .from('app_stats')
          .select('*')
          .maybeSingle();

        if (data) {
          const randomThreats = Math.floor(Math.random() * 100) + 50;
          const randomUsers = Math.floor(Math.random() * 5) + 1;

          await supabase
            .from('app_stats')
            .update({
              threats_detected: data.threats_detected + randomThreats,
              users_protected: data.users_protected + randomUsers,
              updated_at: new Date().toISOString(),
            })
            .eq('id', data.id);
        }
      } catch (error) {
        console.error('Error updating live stats:', error);
      }
    }, 30000);

    return () => clearInterval(updateInterval);
  }, []);
};
