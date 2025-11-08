import { createClient } from 'npm:@supabase/supabase-js@2.39.7';
import { z } from 'npm:zod@3.22.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

interface AnalysisResult {
  risk: 'high' | 'medium' | 'low' | 'safe';
  indicators: string[];
  details: {
    domain: string;
    protocol: string;
    hasSSL: boolean;
    suspiciousPatterns: string[];
    blacklisted: boolean;
    lastScanned: string;
  };
}

const urlSchema = z.object({
  url: z.string().url('Invalid URL format'),
  apiKey: z.string().optional(),
});

async function analyzeUrl(url: string): Promise<AnalysisResult> {
  const indicators: string[] = [];
  const urlObj = new URL(url);
  
  // Check for common phishing indicators
  if (url.includes('secure') || url.includes('account') || url.includes('login')) {
    indicators.push('Contains sensitive keywords');
  }
  
  if (url.match(/[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}/)) {
    indicators.push('Uses IP address instead of domain name');
  }
  
  if (url.split('.').length > 3) {
    indicators.push('Excessive subdomains');
  }
  
  if (url.includes('@')) {
    indicators.push('Contains @ symbol');
  }

  if (url.length > 100) {
    indicators.push('Unusually long URL');
  }

  if (urlObj.searchParams.toString().length > 100) {
    indicators.push('Excessive query parameters');
  }
  
  // Determine risk level based on indicators
  let risk: 'high' | 'medium' | 'low' | 'safe' = 'safe';
  if (indicators.length >= 3) {
    risk = 'high';
  } else if (indicators.length >= 2) {
    risk = 'medium';
  } else if (indicators.length >= 1) {
    risk = 'low';
  }
  
  return {
    risk,
    indicators,
    details: {
      domain: urlObj.hostname,
      protocol: urlObj.protocol,
      hasSSL: urlObj.protocol === 'https:',
      suspiciousPatterns: indicators,
      blacklisted: false,
      lastScanned: new Date().toISOString(),
    },
  };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }
  
  try {
    const body = await req.json();
    const { url, apiKey } = urlSchema.parse(body);
    
    // Validate API key if provided
    if (apiKey) {
      const supabase = createClient(
        Deno.env.get('SUPABASE_URL') ?? '',
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
      );

      const { data: keyData, error: keyError } = await supabase
        .from('api_keys')
        .select('id, user_id')
        .eq('key', apiKey)
        .single();

      if (keyError || !keyData) {
        throw new Error('Invalid API key');
      }

      // Update last used timestamp
      await supabase
        .from('api_keys')
        .update({ last_used: new Date().toISOString() })
        .eq('id', keyData.id);
    }
    
    const result = await analyzeUrl(url);
    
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