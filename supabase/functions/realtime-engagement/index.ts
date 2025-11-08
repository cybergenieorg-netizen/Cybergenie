import { createClient } from 'npm:@supabase/supabase-js@2.40.0';
import { z } from 'npm:zod@3.22.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

// Real-time engagement event schema
const engagementEventSchema = z.object({
  event_type: z.enum(['user_joined', 'user_left', 'page_view', 'interaction', 'scan_performed', 'threat_detected']),
  user_id: z.string().optional(),
  session_id: z.string(),
  data: z.record(z.any()).optional(),
  timestamp: z.string().optional()
});

// Analytics query schema
const analyticsQuerySchema = z.object({
  timeframe: z.enum(['1h', '24h', '7d', '30d']).default('24h'),
  metrics: z.array(z.enum(['active_users', 'page_views', 'sessions', 'engagement_score', 'device_breakdown', 'geographic_data'])).optional()
});

async function processEngagementEvent(event: any, supabase: any) {
  const { event_type, user_id, session_id, data, timestamp } = event;
  const eventTime = timestamp || new Date().toISOString();

  try {
    // Store the event
    await supabase
      .from('real_time_events')
      .insert({
        event_type,
        user_id,
        session_id,
        data: data || {},
        created_at: eventTime
      });

    // Update session metrics based on event type
    if (session_id) {
      const updates: any = {
        updated_at: eventTime,
        'engagement_metrics.last_activity': eventTime
      };

      switch (event_type) {
        case 'page_view':
          // Increment page views
          const { data: session } = await supabase
            .from('user_sessions')
            .select('engagement_metrics')
            .eq('session_id', session_id)
            .single();

          if (session) {
            updates['engagement_metrics.page_views'] = (session.engagement_metrics?.page_views || 0) + 1;
          }
          break;

        case 'interaction':
          // Increment interactions
          const { data: interactionSession } = await supabase
            .from('user_sessions')
            .select('engagement_metrics')
            .eq('session_id', session_id)
            .single();

          if (interactionSession) {
            updates['engagement_metrics.interactions'] = (interactionSession.engagement_metrics?.interactions || 0) + 1;
          }
          break;

        case 'user_left':
          updates.is_active = false;
          if (data?.time_spent) {
            updates['engagement_metrics.time_spent'] = data.time_spent;
          }
          break;
      }

      await supabase
        .from('user_sessions')
        .update(updates)
        .eq('session_id', session_id);
    }

    // Send real-time notifications for important events
    if (event_type === 'threat_detected' && user_id) {
      // Send email notification for threat detection
      await fetch(`${Deno.env.get('SUPABASE_URL')}/functions/v1/email-notifications`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          type: 'threat_detected',
          recipient: data?.user_email || 'admin@phishguard.com',
          data: {
            subject: 'Threat Detected',
            message: `A ${data?.threat_level || 'unknown'} level threat was detected.`,
            priority: data?.threat_level === 'high' ? 'critical' : 'medium',
            metadata: {
              threat_type: data?.threat_type,
              url: data?.url,
              indicators: data?.indicators
            }
          }
        })
      });

      // Create real-time alert
      await supabase
        .from('real_time_alerts')
        .insert({
          user_id,
          type: 'threat_detected',
          severity: data?.threat_level || 'medium',
          message: `Threat detected: ${data?.threat_type || 'Unknown threat'}`,
          data: data || {}
        });
    }

    return { success: true };
  } catch (error) {
    console.error('Error processing engagement event:', error);
    throw error;
  }
}

async function getAnalytics(query: any, supabase: any) {
  const { timeframe, metrics } = query;
  
  // Calculate time range
  const now = new Date();
  let startTime: Date;
  
  switch (timeframe) {
    case '1h':
      startTime = new Date(now.getTime() - 60 * 60 * 1000);
      break;
    case '24h':
      startTime = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      break;
    case '7d':
      startTime = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      break;
    case '30d':
      startTime = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      break;
    default:
      startTime = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  }

  const analytics: any = {};

  try {
    // Active users
    if (!metrics || metrics.includes('active_users')) {
      const { count: activeUsers } = await supabase
        .from('user_sessions')
        .select('*', { count: 'exact', head: true })
        .eq('is_active', true)
        .gte('updated_at', new Date(now.getTime() - 5 * 60 * 1000).toISOString());

      analytics.active_users = activeUsers || 0;
    }

    // Total sessions
    if (!metrics || metrics.includes('sessions')) {
      const { count: totalSessions } = await supabase
        .from('user_sessions')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', startTime.toISOString());

      analytics.total_sessions = totalSessions || 0;
    }

    // Page views and detailed metrics
    if (!metrics || metrics.includes('page_views') || metrics.includes('engagement_score')) {
      const { data: sessions } = await supabase
        .from('user_sessions')
        .select('engagement_metrics, device_info, location_info')
        .gte('created_at', startTime.toISOString());

      if (sessions) {
        const totalPageViews = sessions.reduce((sum, session) => 
          sum + (session.engagement_metrics?.page_views || 0), 0);
        
        const totalInteractions = sessions.reduce((sum, session) => 
          sum + (session.engagement_metrics?.interactions || 0), 0);
        
        const totalTimeSpent = sessions.reduce((sum, session) => 
          sum + (session.engagement_metrics?.time_spent || 0), 0);

        analytics.page_views = totalPageViews;
        analytics.total_interactions = totalInteractions;
        analytics.average_session_time = sessions.length > 0 ? totalTimeSpent / sessions.length : 0;

        // Calculate engagement score
        const avgInteractions = totalInteractions / Math.max(sessions.length, 1);
        const avgTimeSpent = totalTimeSpent / Math.max(sessions.length, 1);
        analytics.engagement_score = Math.min(100, (avgInteractions * 10) + (avgTimeSpent / 60));
      }
    }

    // Device breakdown
    if (!metrics || metrics.includes('device_breakdown')) {
      const { data: deviceSessions } = await supabase
        .from('user_sessions')
        .select('device_info')
        .gte('created_at', startTime.toISOString());

      if (deviceSessions) {
        const deviceCounts = deviceSessions.reduce((acc, session) => {
          const device = session.device_info?.device || 'unknown';
          acc[device] = (acc[device] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);

        analytics.device_breakdown = Object.entries(deviceCounts).map(([device, count]) => ({
          device,
          count,
          percentage: (count / deviceSessions.length) * 100
        }));
      }
    }

    // Geographic data
    if (!metrics || metrics.includes('geographic_data')) {
      const { data: geoSessions } = await supabase
        .from('user_sessions')
        .select('location_info')
        .gte('created_at', startTime.toISOString());

      if (geoSessions) {
        const geoCounts = geoSessions.reduce((acc, session) => {
          const country = session.location_info?.country || 'Unknown';
          acc[country] = (acc[country] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);

        analytics.geographic_data = Object.entries(geoCounts).map(([country, users]) => ({
          country,
          users,
          percentage: (users / geoSessions.length) * 100
        }));
      }
    }

    // Real-time events summary
    const { data: recentEvents } = await supabase
      .from('real_time_events')
      .select('event_type, created_at')
      .gte('created_at', startTime.toISOString())
      .order('created_at', { ascending: false })
      .limit(100);

    if (recentEvents) {
      const eventCounts = recentEvents.reduce((acc, event) => {
        acc[event.event_type] = (acc[event.event_type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      analytics.recent_events = eventCounts;
      analytics.total_events = recentEvents.length;
    }

    analytics.timeframe = timeframe;
    analytics.generated_at = now.toISOString();

    return analytics;
  } catch (error) {
    console.error('Error generating analytics:', error);
    throw error;
  }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  );

  try {
    if (req.method === 'POST') {
      // Process engagement event
      const body = await req.json();
      const event = engagementEventSchema.parse(body);
      
      const result = await processEngagementEvent(event, supabase);
      
      return new Response(
        JSON.stringify(result),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    } else if (req.method === 'GET') {
      // Get analytics
      const url = new URL(req.url);
      const timeframe = url.searchParams.get('timeframe') || '24h';
      const metricsParam = url.searchParams.get('metrics');
      const metrics = metricsParam ? metricsParam.split(',') : undefined;
      
      const query = analyticsQuerySchema.parse({ timeframe, metrics });
      const analytics = await getAnalytics(query, supabase);
      
      return new Response(
        JSON.stringify(analytics),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    } else {
      throw new Error('Method not allowed');
    }
  } catch (error) {
    console.error('Real-time engagement error:', error);
    
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Internal server error' 
      }),
      { 
        status: error instanceof z.ZodError ? 400 : 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});