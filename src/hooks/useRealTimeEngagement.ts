import { useEffect, useState, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { supabase } from '../lib/supabase';
import { RootState } from '../store/store';
import UAParser from 'ua-parser-js';

export interface UserSession {
  id: string;
  user_id?: string;
  session_id: string;
  device_info: {
    browser: string;
    os: string;
    device: string;
    screen_resolution: string;
    user_agent: string;
    is_mobile: boolean;
    is_tablet: boolean;
    is_desktop: boolean;
  };
  location_info: {
    country?: string;
    city?: string;
    timezone: string;
    ip_address?: string;
  };
  engagement_metrics: {
    page_views: number;
    time_spent: number;
    interactions: number;
    scroll_depth: number;
    clicks: number;
    last_activity: string;
    session_start: string;
  };
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface RealTimeStats {
  active_users: number;
  total_sessions: number;
  page_views: number;
  average_session_time: number;
  bounce_rate: number;
  top_pages: { page: string; views: number }[];
  device_breakdown: { device: string; count: number; percentage: number }[];
  geographic_data: { country: string; users: number; percentage: number }[];
  browser_stats: { browser: string; count: number }[];
  engagement_score: number;
  conversion_rate: number;
}

export const useRealTimeEngagement = () => {
  const [currentSession, setCurrentSession] = useState<UserSession | null>(null);
  const [realTimeStats, setRealTimeStats] = useState<RealTimeStats>({
    active_users: 0,
    total_sessions: 0,
    page_views: 0,
    average_session_time: 0,
    bounce_rate: 0,
    top_pages: [],
    device_breakdown: [],
    geographic_data: [],
    browser_stats: [],
    engagement_score: 0,
    conversion_rate: 0
  });
  const [isTracking, setIsTracking] = useState(false);
  const [sessionStartTime, setSessionStartTime] = useState<number>(Date.now());
  const user = useSelector((state: RootState) => state.auth.user);

  const generateSessionId = () => {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  const getDeviceInfo = () => {
    const parser = new UAParser();
    const result = parser.getResult();
    
    return {
      browser: `${result.browser.name || 'Unknown'} ${result.browser.version || ''}`.trim(),
      os: `${result.os.name || 'Unknown'} ${result.os.version || ''}`.trim(),
      device: result.device.type || 'desktop',
      screen_resolution: `${window.screen.width}x${window.screen.height}`,
      user_agent: navigator.userAgent,
      is_mobile: result.device.type === 'mobile',
      is_tablet: result.device.type === 'tablet',
      is_desktop: !result.device.type || result.device.type === 'desktop'
    };
  };

  const getLocationInfo = async () => {
    try {
      // Use multiple fallback services for better reliability
      let locationData = null;
      
      try {
        const response = await fetch('https://ipapi.co/json/', { timeout: 5000 });
        locationData = await response.json();
      } catch {
        try {
          const response = await fetch('https://api.ipify.org?format=json');
          const ipData = await response.json();
          locationData = { ip: ipData.ip };
        } catch {
          // Fallback to basic info
        }
      }
      
      return {
        country: locationData?.country_name || 'Unknown',
        city: locationData?.city || 'Unknown',
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        ip_address: locationData?.ip || 'Unknown'
      };
    } catch (error) {
      return {
        country: 'Unknown',
        city: 'Unknown',
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        ip_address: 'Unknown'
      };
    }
  };

  const startSession = useCallback(async () => {
    if (isTracking) return;

    const sessionId = generateSessionId();
    const deviceInfo = getDeviceInfo();
    const locationInfo = await getLocationInfo();
    const now = new Date().toISOString();

    const sessionData: Partial<UserSession> = {
      user_id: user?.id,
      session_id: sessionId,
      device_info: deviceInfo,
      location_info: locationInfo,
      engagement_metrics: {
        page_views: 1,
        time_spent: 0,
        interactions: 0,
        scroll_depth: 0,
        clicks: 0,
        last_activity: now,
        session_start: now
      },
      is_active: true
    };

    try {
      const { data, error } = await supabase
        .from('user_sessions')
        .insert(sessionData)
        .select()
        .single();

      if (error) throw error;

      setCurrentSession(data);
      setIsTracking(true);
      setSessionStartTime(Date.now());

      // Store session ID in localStorage for persistence
      localStorage.setItem('phishguard_session_id', sessionId);
      localStorage.setItem('phishguard_session_start', Date.now().toString());

      // Send real-time notification about new user
      await supabase
        .from('real_time_events')
        .insert({
          event_type: 'user_joined',
          data: {
            session_id: sessionId,
            device: deviceInfo.device,
            location: locationInfo.country
          }
        });

    } catch (error) {
      console.error('Error starting session:', error);
    }
  }, [user, isTracking]);

  const updateEngagement = useCallback(async (type: 'page_view' | 'interaction' | 'time_update' | 'scroll' | 'click', data?: any) => {
    if (!currentSession) return;

    try {
      // First fetch the current session to get the latest engagement_metrics
      const { data: sessionData, error: fetchError } = await supabase
        .from('user_sessions')
        .select('engagement_metrics')
        .eq('id', currentSession.id)
        .single();

      if (fetchError) {
        console.warn('Error fetching current session:', fetchError);
        return;
      }

      const now = new Date().toISOString();
      const timeSpent = Math.floor((Date.now() - sessionStartTime) / 1000);

      // Get current engagement metrics and update them
      const currentMetrics = sessionData.engagement_metrics || currentSession.engagement_metrics;
      const updatedMetrics = {
        ...currentMetrics,
        last_activity: now,
        time_spent: timeSpent
      };

      switch (type) {
        case 'page_view':
          updatedMetrics.page_views = (currentMetrics.page_views || 0) + 1;
          break;
        case 'interaction':
          updatedMetrics.interactions = (currentMetrics.interactions || 0) + 1;
          break;
        case 'scroll':
          updatedMetrics.scroll_depth = Math.max(
            currentMetrics.scroll_depth || 0,
            data?.scrollDepth || 0
          );
          break;
        case 'click':
          updatedMetrics.clicks = (currentMetrics.clicks || 0) + 1;
          break;
      }

      // Update the entire engagement_metrics object
      const { error } = await supabase
        .from('user_sessions')
        .update({
          engagement_metrics: updatedMetrics,
          updated_at: now
        })
        .eq('id', currentSession.id);

      if (error) throw error;

      // Update local state
      setCurrentSession(prev => prev ? {
        ...prev,
        engagement_metrics: {
          page_views: updatedMetrics.page_views || 0,
          time_spent: updatedMetrics.time_spent || 0,
          interactions: updatedMetrics.interactions || 0,
          scroll_depth: updatedMetrics.scroll_depth || 0,
          clicks: updatedMetrics.clicks || 0,
          last_activity: updatedMetrics.last_activity,
          session_start: updatedMetrics.session_start || prev.engagement_metrics.session_start
        }
      } : null);

    } catch (error) {
      console.error('Error updating engagement:', error);
    }
  }, [currentSession, sessionStartTime]);

  const endSession = useCallback(async () => {
    if (!currentSession) return;

    try {
      // First fetch the current engagement metrics
      const { data: sessionData, error: fetchError } = await supabase
        .from('user_sessions')
        .select('engagement_metrics')
        .eq('id', currentSession.id)
        .single();

      if (fetchError) {
        console.warn('Error fetching session for end:', fetchError);
        return;
      }

      const timeSpent = Math.floor((Date.now() - sessionStartTime) / 1000);
      const currentMetrics = sessionData.engagement_metrics || currentSession.engagement_metrics;
      
      const updatedMetrics = {
        ...currentMetrics,
        time_spent: timeSpent
      };

      await supabase
        .from('user_sessions')
        .update({ 
          is_active: false,
          engagement_metrics: updatedMetrics,
          updated_at: new Date().toISOString()
        })
        .eq('id', currentSession.id);

      // Send session end event
      await supabase
        .from('real_time_events')
        .insert({
          event_type: 'user_left',
          data: {
            session_id: currentSession.session_id,
            time_spent: timeSpent,
            page_views: updatedMetrics.page_views || 0
          }
        });

      setIsTracking(false);
      setCurrentSession(null);
      localStorage.removeItem('phishguard_session_id');
      localStorage.removeItem('phishguard_session_start');
    } catch (error) {
      console.error('Error ending session:', error);
    }
  }, [currentSession, sessionStartTime]);

  const fetchRealTimeStats = useCallback(async () => {
    try {
      const now = new Date();
      const fiveMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000);
      const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

      // Get active users (active in last 5 minutes)
      const { count: activeUsers } = await supabase
        .from('user_sessions')
        .select('*', { count: 'exact', head: true })
        .eq('is_active', true)
        .gte('updated_at', fiveMinutesAgo.toISOString());

      // Get total sessions today
      const { count: totalSessions } = await supabase
        .from('user_sessions')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', now.toISOString().split('T')[0]);

      // Get detailed session data for analytics
      const { data: sessions } = await supabase
        .from('user_sessions')
        .select('*')
        .gte('created_at', oneDayAgo.toISOString());

      if (sessions) {
        const totalPageViews = sessions.reduce((sum, session) => 
          sum + (session.engagement_metrics?.page_views || 0), 0);
        
        const totalTimeSpent = sessions.reduce((sum, session) => 
          sum + (session.engagement_metrics?.time_spent || 0), 0);
        
        const avgSessionTime = sessions.length > 0 ? totalTimeSpent / sessions.length : 0;
        
        // Calculate bounce rate (sessions with only 1 page view)
        const bouncedSessions = sessions.filter(s => s.engagement_metrics?.page_views <= 1).length;
        const bounceRate = sessions.length > 0 ? (bouncedSessions / sessions.length) * 100 : 0;

        // Device breakdown
        const deviceCounts = sessions.reduce((acc, session) => {
          const device = session.device_info?.device || 'unknown';
          acc[device] = (acc[device] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);

        const deviceBreakdown = Object.entries(deviceCounts).map(([device, count]) => ({
          device,
          count,
          percentage: (count / sessions.length) * 100
        }));

        // Geographic data
        const geoCounts = sessions.reduce((acc, session) => {
          const country = session.location_info?.country || 'Unknown';
          acc[country] = (acc[country] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);

        const geoData = Object.entries(geoCounts).map(([country, users]) => ({
          country,
          users,
          percentage: (users / sessions.length) * 100
        }));

        // Browser stats
        const browserCounts = sessions.reduce((acc, session) => {
          const browser = session.device_info?.browser?.split(' ')[0] || 'Unknown';
          acc[browser] = (acc[browser] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);

        const browserStats = Object.entries(browserCounts).map(([browser, count]) => ({
          browser,
          count
        }));

        // Calculate engagement score
        const avgInteractions = sessions.reduce((sum, s) => sum + (s.engagement_metrics?.interactions || 0), 0) / sessions.length;
        const avgScrollDepth = sessions.reduce((sum, s) => sum + (s.engagement_metrics?.scroll_depth || 0), 0) / sessions.length;
        const engagementScore = Math.min(100, (avgInteractions * 10) + (avgScrollDepth / 10) + (avgSessionTime / 60));

        setRealTimeStats({
          active_users: activeUsers || 0,
          total_sessions: totalSessions || 0,
          page_views: totalPageViews,
          average_session_time: avgSessionTime,
          bounce_rate: bounceRate,
          top_pages: [], // Would need page tracking implementation
          device_breakdown: deviceBreakdown,
          geographic_data: geoData,
          browser_stats: browserStats,
          engagement_score: engagementScore,
          conversion_rate: 0 // Would need conversion tracking
        });
      }
    } catch (error) {
      console.error('Error fetching real-time stats:', error);
    }
  }, []);

  // Track scroll depth
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollDepth = Math.round((scrollTop / docHeight) * 100);
      
      if (scrollDepth > 0 && scrollDepth % 25 === 0) { // Track at 25%, 50%, 75%, 100%
        updateEngagement('scroll', { scrollDepth });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [updateEngagement]);

  // Track clicks
  useEffect(() => {
    const handleClick = () => {
      updateEngagement('click');
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [updateEngagement]);

  // Initialize session and set up tracking
  useEffect(() => {
    startSession();
    
    // Set up periodic stats updates
    const statsInterval = setInterval(fetchRealTimeStats, 15000); // Every 15 seconds
    fetchRealTimeStats(); // Initial fetch

    // Track page visibility changes
    const handleVisibilityChange = () => {
      if (document.hidden) {
        updateEngagement('time_update');
      } else {
        updateEngagement('interaction');
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Track beforeunload to end session
    const handleBeforeUnload = () => {
      endSession();
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    // Clean up on unmount
    return () => {
      clearInterval(statsInterval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      endSession();
    };
  }, []);

  // Track route changes
  useEffect(() => {
    updateEngagement('page_view');
  }, [window.location.pathname]);

  // Set up real-time subscriptions
  useEffect(() => {
    const channel = supabase
      .channel('user_engagement')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'user_sessions',
        },
        () => {
          fetchRealTimeStats();
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'real_time_events',
        },
        (payload) => {
          // Handle real-time events
          console.log('Real-time event:', payload.new);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchRealTimeStats]);

  return {
    currentSession,
    realTimeStats,
    isTracking,
    updateEngagement,
    endSession,
    fetchRealTimeStats
  };
};