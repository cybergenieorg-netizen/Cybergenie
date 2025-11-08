import { createClient } from 'npm:@supabase/supabase-js@2.40.0';
import { z } from 'npm:zod@3.22.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-API-Key',
};

// API schemas
const apiKeySchema = z.object({
  name: z.string().min(1),
  rateLimit: z.number().min(1).max(10000).default(1000)
});

const logEntrySchema = z.object({
  level: z.enum(['debug', 'info', 'warn', 'error', 'critical']),
  service: z.string(),
  message: z.string(),
  metadata: z.record(z.any()).optional()
});

const securityIncidentSchema = z.object({
  incidentType: z.string(),
  severity: z.enum(['low', 'medium', 'high', 'critical']),
  title: z.string(),
  description: z.string(),
  metadata: z.record(z.any()).optional()
});

// Rate limiting function
async function checkRateLimit(supabase: any, identifier: string, endpoint: string): Promise<boolean> {
  try {
    const { data: rateLimit } = await supabase
      .from('rate_limits')
      .select('*')
      .eq('identifier', identifier)
      .eq('endpoint', endpoint)
      .single();

    if (!rateLimit) {
      // Create new rate limit entry
      await supabase
        .from('rate_limits')
        .insert({
          identifier,
          endpoint,
          requests_count: 1,
          window_start: new Date().toISOString(),
          max_requests: 100
        });
      return true;
    }

    const windowStart = new Date(rateLimit.window_start);
    const windowDuration = 3600000; // 1 hour in milliseconds
    const now = Date.now();

    // Check if window has expired
    if (now - windowStart.getTime() > windowDuration) {
      // Reset window
      await supabase
        .from('rate_limits')
        .update({
          requests_count: 1,
          window_start: new Date().toISOString()
        })
        .eq('id', rateLimit.id);
      return true;
    }

    // Check if limit exceeded
    if (rateLimit.requests_count >= rateLimit.max_requests) {
      return false;
    }

    // Increment counter
    await supabase
      .from('rate_limits')
      .update({
        requests_count: rateLimit.requests_count + 1
      })
      .eq('id', rateLimit.id);

    return true;
  } catch (error) {
    console.error('Rate limit check error:', error);
    return true; // Allow request on error
  }
}

// Logging function
async function logRequest(supabase: any, level: string, service: string, message: string, metadata: any = {}, req: Request) {
  try {
    await supabase
      .from('system_logs')
      .insert({
        level,
        service,
        message,
        metadata,
        ip_address: req.headers.get('x-forwarded-for') || 'unknown',
        user_agent: req.headers.get('user-agent') || 'unknown'
      });
  } catch (error) {
    console.error('Logging error:', error);
  }
}

// API key validation
async function validateApiKey(supabase: any, apiKey: string): Promise<{ valid: boolean; userId?: string; keyData?: any }> {
  try {
    const { data: keyData, error } = await supabase
      .from('api_keys')
      .select('*')
      .eq('key', apiKey)
      .single();

    if (error || !keyData) {
      return { valid: false };
    }

    // Update last used timestamp
    await supabase
      .from('api_keys')
      .update({ last_used: new Date().toISOString() })
      .eq('id', keyData.id);

    return { valid: true, userId: keyData.user_id, keyData };
  } catch (error) {
    console.error('API key validation error:', error);
    return { valid: false };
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

  const url = new URL(req.url);
  const path = url.pathname.replace('/backend-api/', '');
  const method = req.method;

  try {
    // Extract API key if provided
    const apiKey = req.headers.get('X-API-Key');
    let userId: string | undefined;

    if (apiKey) {
      const { valid, userId: validatedUserId } = await validateApiKey(supabase, apiKey);
      if (!valid) {
        await logRequest(supabase, 'warn', 'backend-api', 'Invalid API key used', { apiKey: apiKey.substring(0, 10) + '...' }, req);
        return new Response(
          JSON.stringify({ error: 'Invalid API key' }),
          { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      userId = validatedUserId;
    }

    // Rate limiting
    const identifier = apiKey || req.headers.get('x-forwarded-for') || 'unknown';
    const rateLimitPassed = await checkRateLimit(supabase, identifier, path);
    
    if (!rateLimitPassed) {
      await logRequest(supabase, 'warn', 'backend-api', 'Rate limit exceeded', { endpoint: path, identifier }, req);
      return new Response(
        JSON.stringify({ error: 'Rate limit exceeded' }),
        { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Route handling
    switch (path) {
      case 'health':
        if (method === 'GET') {
          const healthData = {
            status: 'healthy',
            timestamp: new Date().toISOString(),
            version: '2.0.0',
            services: {
              database: 'connected',
              googleSafeBrowsing: Deno.env.get('GOOGLE_SAFE_BROWSING_API_KEY') ? 'configured' : 'not_configured',
              realTimeAPI: 'active'
            }
          };
          
          await logRequest(supabase, 'info', 'backend-api', 'Health check performed', healthData, req);
          
          return new Response(
            JSON.stringify(healthData),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        break;

      case 'api-keys':
        if (method === 'POST' && userId) {
          const body = await req.json();
          const { name, rateLimit } = apiKeySchema.parse(body);
          
          // Generate new API key
          const newKey = `pk_${crypto.randomUUID().replace(/-/g, '')}`;
          
          const { error } = await supabase
            .from('api_keys')
            .insert({
              user_id: userId,
              name,
              key: newKey,
              rate_limit: rateLimit
            });

          if (error) throw error;

          await logRequest(supabase, 'info', 'backend-api', 'New API key generated', { name, userId }, req);

          return new Response(
            JSON.stringify({ key: newKey, name, rateLimit }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        } else if (method === 'GET' && userId) {
          const { data: keys } = await supabase
            .from('api_keys')
            .select('id, name, rate_limit, calls_count, last_used, created_at')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

          return new Response(
            JSON.stringify({ keys: keys || [] }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        break;

      case 'logs':
        if (method === 'POST') {
          const body = await req.json();
          const logData = logEntrySchema.parse(body);
          
          await supabase
            .from('system_logs')
            .insert({
              ...logData,
              user_id: userId,
              ip_address: req.headers.get('x-forwarded-for') || 'unknown',
              user_agent: req.headers.get('user-agent') || 'unknown'
            });

          return new Response(
            JSON.stringify({ success: true }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        } else if (method === 'GET') {
          // Only admins can view logs
          const { data: user } = await supabase.auth.getUser();
          const isAdmin = user?.user?.user_metadata?.is_admin === true;
          
          if (!isAdmin) {
            return new Response(
              JSON.stringify({ error: 'Unauthorized' }),
              { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
          }

          const limit = parseInt(url.searchParams.get('limit') || '50');
          const level = url.searchParams.get('level');
          
          let query = supabase
            .from('system_logs')
            .select('*')
            .order('created_at', { ascending: false })
            .limit(limit);

          if (level) {
            query = query.eq('level', level);
          }

          const { data: logs } = await query;

          return new Response(
            JSON.stringify({ logs: logs || [] }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        break;

      case 'security-incidents':
        if (method === 'POST') {
          const body = await req.json();
          const incidentData = securityIncidentSchema.parse(body);
          
          const { data: incident, error } = await supabase
            .from('security_incidents')
            .insert({
              incident_type: incidentData.incidentType,
              severity: incidentData.severity,
              title: incidentData.title,
              description: incidentData.description,
              metadata: incidentData.metadata || {},
              source_ip: req.headers.get('x-forwarded-for') || 'unknown',
              user_agent: req.headers.get('user-agent') || 'unknown'
            })
            .select()
            .single();

          if (error) throw error;

          await logRequest(supabase, 'warn', 'backend-api', 'Security incident reported', { 
            incidentId: incident.id, 
            severity: incidentData.severity 
          }, req);

          return new Response(
            JSON.stringify({ incident }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        break;

      case 'threat-intelligence':
        if (method === 'GET') {
          const threatType = url.searchParams.get('type');
          const limit = parseInt(url.searchParams.get('limit') || '20');
          
          let query = supabase
            .from('threat_intelligence')
            .select('*')
            .eq('is_active', true)
            .order('last_seen', { ascending: false })
            .limit(limit);

          if (threatType) {
            query = query.eq('threat_type', threatType);
          }

          const { data: threats } = await query;

          return new Response(
            JSON.stringify({ threats: threats || [] }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        break;

      case 'analytics':
        if (method === 'GET') {
          const timeframe = url.searchParams.get('timeframe') || '24h';
          
          // Call user analytics function
          const analyticsResponse = await fetch(
            `${Deno.env.get('SUPABASE_URL')}/functions/v1/user-analytics?timeframe=${timeframe}`,
            {
              headers: {
                'Authorization': `Bearer ${Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')}`
              }
            }
          );

          const analyticsData = await analyticsResponse.json();

          return new Response(
            JSON.stringify(analyticsData),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        break;

      case 'user-preferences':
        if (method === 'GET' && userId) {
          const category = url.searchParams.get('category');
          
          let query = supabase
            .from('user_preferences')
            .select('*')
            .eq('user_id', userId);

          if (category) {
            query = query.eq('category', category);
          }

          const { data: preferences } = await query;

          return new Response(
            JSON.stringify({ preferences: preferences || [] }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        } else if (method === 'POST' && userId) {
          const { category, preferences } = await req.json();
          
          const { error } = await supabase
            .from('user_preferences')
            .upsert({
              user_id: userId,
              category,
              preferences
            });

          if (error) throw error;

          return new Response(
            JSON.stringify({ success: true }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        break;

      default:
        return new Response(
          JSON.stringify({ error: 'Endpoint not found' }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
    }

    return new Response(
      JSON.stringify({ error: 'Method not allowed for this endpoint' }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    await logRequest(supabase, 'error', 'backend-api', 'API error occurred', { 
      error: error instanceof Error ? error.message : 'Unknown error',
      path,
      method
    }, req);

    console.error('Backend API Error:', error);
    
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