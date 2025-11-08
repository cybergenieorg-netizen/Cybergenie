import { createClient } from 'npm:@supabase/supabase-js@2.40.0';
import { z } from 'npm:zod@3.22.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

interface RealtimeAnalysisResult {
  url: string;
  risk: 'high' | 'medium' | 'low' | 'safe';
  indicators: string[];
  details: {
    domain: string;
    protocol: string;
    hasSSL: boolean;
    suspiciousPatterns: string[];
    blacklisted: boolean;
    lastScanned: string;
    realtimeMetrics: {
      responseTime: number;
      sslCertificateStatus: string;
      dnsRecords: Record<string, string>;
      whoisData: Record<string, string>;
      headers: Record<string, string>;
    };
  };
}

const analysisRequestSchema = z.object({
  url: z.string().url('Invalid URL format'),
  apiKey: z.string().optional(),
  options: z.object({
    checkDNS: z.boolean().default(true),
    checkSSL: z.boolean().default(true),
    checkWhois: z.boolean().default(true),
    checkHeaders: z.boolean().default(true),
  }).optional(),
});

async function performRealtimeAnalysis(url: string): Promise<RealtimeAnalysisResult> {
  const startTime = Date.now();
  const urlObj = new URL(url);
  const indicators: string[] = [];
  
  // Basic URL analysis
  if (url.includes('secure') || url.includes('account') || url.includes('login')) {
    indicators.push('Contains sensitive keywords');
  }
  
  if (url.match(/[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}/)) {
    indicators.push('Uses IP address instead of domain name');
  }

  // Fetch SSL certificate info
  let sslStatus = 'unknown';
  try {
    const response = await fetch(`https://${urlObj.hostname}`);
    sslStatus = response.headers.get('strict-transport-security') ? 'valid' : 'missing HSTS';
  } catch (error) {
    sslStatus = 'invalid or expired';
    indicators.push('SSL certificate issues detected');
  }

  // Simulate DNS checks (in production, use actual DNS resolution)
  const dnsRecords = {
    'A': '192.168.1.1',
    'MX': 'mail.example.com',
    'TXT': 'v=spf1 include:_spf.example.com ~all'
  };

  // Simulate WHOIS data (in production, use actual WHOIS lookup)
  const whoisData = {
    'registrar': 'Example Registrar',
    'creation_date': '2020-01-01',
    'expiration_date': '2025-01-01'
  };

  // Fetch headers
  let headers = {};
  try {
    const response = await fetch(url);
    headers = Object.fromEntries(response.headers.entries());
  } catch (error) {
    indicators.push('Failed to fetch headers');
  }

  // Calculate response time
  const responseTime = Date.now() - startTime;
  if (responseTime > 2000) {
    indicators.push('Slow response time');
  }

  // Determine risk level
  let risk: 'high' | 'medium' | 'low' | 'safe' = 'safe';
  if (indicators.length >= 3) {
    risk = 'high';
  } else if (indicators.length >= 2) {
    risk = 'medium';
  } else if (indicators.length >= 1) {
    risk = 'low';
  }

  return {
    url,
    risk,
    indicators,
    details: {
      domain: urlObj.hostname,
      protocol: urlObj.protocol,
      hasSSL: urlObj.protocol === 'https:',
      suspiciousPatterns: indicators,
      blacklisted: false,
      lastScanned: new Date().toISOString(),
      realtimeMetrics: {
        responseTime,
        sslCertificateStatus: sslStatus,
        dnsRecords,
        whoisData,
        headers: headers as Record<string, string>,
      },
    },
  };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { url, apiKey, options } = analysisRequestSchema.parse(body);

    // Validate API key if provided
    if (apiKey) {
      const supabase = createClient(
        Deno.env.get('SUPABASE_URL') ?? '',
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
      );

      const { data: keyData, error: keyError } = await supabase
        .from('api_keys')
        .select('id, user_id, rate_limit, calls_count')
        .eq('key', apiKey)
        .single();

      if (keyError || !keyData) {
        throw new Error('Invalid API key');
      }

      // Rate limiting check
      if (keyData.calls_count >= keyData.rate_limit) {
        throw new Error('Rate limit exceeded');
      }

      // Update API key usage
      await supabase
        .from('api_keys')
        .update({ 
          last_used: new Date().toISOString(),
          calls_count: keyData.calls_count + 1
        })
        .eq('id', keyData.id);
    }

    const result = await performRealtimeAnalysis(url);

    // Store analysis result
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    await supabase
      .from('scan_reports')
      .insert({
        url: result.url,
        risk_level: result.risk,
        indicators: result.indicators,
        details: result.details,
      });

    return new Response(
      JSON.stringify(result),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  } catch (error) {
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