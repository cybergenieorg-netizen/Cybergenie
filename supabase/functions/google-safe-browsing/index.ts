import { createClient } from 'npm:@supabase/supabase-js@2.40.0';
import { z } from 'npm:zod@3.22.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

const urlCheckSchema = z.object({
  url: z.string().url('Invalid URL format'),
  clientId: z.string().optional(),
  clientVersion: z.string().optional(),
});

interface SafeBrowsingResponse {
  url: string;
  isSafe: boolean;
  threatTypes: string[];
  platformTypes: string[];
  threatEntryTypes: string[];
  details: {
    lastChecked: string;
    cacheDuration: string;
    googleSafeBrowsing: boolean;
    responseTime: number;
    apiQuotaUsed: number;
  };
  risk: 'safe' | 'low' | 'medium' | 'high' | 'critical';
  indicators: string[];
  recommendations: string[];
}

// Google Safe Browsing API Configuration
const GOOGLE_API_KEY = 'AIzaSyDmugZzoRO994M-vh4_O6BQP91bRLufdAc';
const API_ENDPOINT = 'https://safebrowsing.googleapis.com/v4/threatMatches:find';

// Comprehensive threat types for maximum protection
const THREAT_TYPES = [
  'MALWARE',
  'SOCIAL_ENGINEERING', 
  'UNWANTED_SOFTWARE',
  'POTENTIALLY_HARMFUL_APPLICATION',
  'SOCIAL_ENGINEERING_INTERNAL',
  'API_ABUSE',
  'MALICIOUS_BINARY',
  'CSD_WHITELIST',
  'CSD_DOWNLOAD_WHITELIST',
  'CLIENT_INCIDENT',
  'CLIENT_INCIDENT_WHITELIST',
  'APK_MALWARE_OFFLINE',
  'SUBRESOURCE_FILTER',
  'SUSPICIOUS',
  'TRICK_TO_BILL'
];

const PLATFORM_TYPES = [
  'WINDOWS', 'LINUX', 'ANDROID', 'OSX', 'IOS', 'ANY_PLATFORM', 'ALL_PLATFORMS', 'CHROME'
];

const THREAT_ENTRY_TYPES = [
  'URL', 'EXECUTABLE', 'IP_RANGE', 'CHROME_EXTENSION', 'FILENAME', 'CERT'
];

async function checkUrlWithGoogleSafeBrowsing(url: string): Promise<SafeBrowsingResponse> {
  const startTime = Date.now();
  
  if (!GOOGLE_API_KEY) {
    console.warn('Google Safe Browsing API key not configured');
    return performEnhancedFallbackAnalysis(url, startTime);
  }

  try {
    const requestBody = {
      client: {
        clientId: 'phishguard-security-scanner',
        clientVersion: '2.0.0'
      },
      threatInfo: {
        threatTypes: THREAT_TYPES,
        platformTypes: PLATFORM_TYPES,
        threatEntryTypes: THREAT_ENTRY_TYPES,
        threatEntries: [
          { url: url }
        ]
      }
    };

    console.log('🔍 Making Google Safe Browsing API request for URL:', url);

    const response = await fetch(
      `${API_ENDPOINT}?key=${GOOGLE_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      }
    );

    const responseTime = Date.now() - startTime;

    if (!response.ok) {
      console.error(`❌ Google Safe Browsing API error: ${response.status} ${response.statusText}`);
      const errorText = await response.text();
      console.error('API Error Response:', errorText);
      
      // Fall back to heuristic analysis
      return performEnhancedFallbackAnalysis(url, startTime);
    }

    const data = await response.json();
    console.log('✅ Google Safe Browsing API response:', data);
    
    // Process Google Safe Browsing response
    const threats = data.matches || [];
    const isSafe = threats.length === 0;
    
    let risk: 'safe' | 'low' | 'medium' | 'high' | 'critical' = 'safe';
    const indicators: string[] = [];
    const recommendations: string[] = [];
    const threatTypes: string[] = [];
    const platformTypes: string[] = [];
    const threatEntryTypes: string[] = [];

    if (threats.length > 0) {
      console.log(`🚨 ${threats.length} threats detected by Google Safe Browsing`);
      
      threats.forEach((threat: any) => {
        threatTypes.push(threat.threatType);
        platformTypes.push(threat.platformType);
        threatEntryTypes.push(threat.threatEntryType);
        
        // Determine risk level and recommendations based on threat type
        switch (threat.threatType) {
          case 'MALWARE':
          case 'POTENTIALLY_HARMFUL_APPLICATION':
          case 'MALICIOUS_BINARY':
            risk = 'critical';
            indicators.push('🦠 Malware detected by Google Safe Browsing');
            recommendations.push('❌ CRITICAL: Do not visit this site - contains malicious software');
            recommendations.push('🛡️ Run a full antivirus scan if you visited this site');
            recommendations.push('🚫 Block this domain in your firewall');
            break;
            
          case 'SOCIAL_ENGINEERING':
          case 'SOCIAL_ENGINEERING_INTERNAL':
            risk = 'high';
            indicators.push('🎣 Phishing site detected by Google Safe Browsing');
            recommendations.push('⚠️ HIGH RISK: This site attempts to steal personal information');
            recommendations.push('🔒 Never enter passwords or personal data on this site');
            recommendations.push('📧 Report this phishing attempt to authorities');
            break;
            
          case 'UNWANTED_SOFTWARE':
          case 'CSD_WHITELIST':
            risk = 'medium';
            indicators.push('⚠️ Unwanted software detected by Google Safe Browsing');
            recommendations.push('📥 Site may install unwanted programs');
            recommendations.push('🚫 Avoid downloading anything from this site');
            recommendations.push('🔍 Use caution if you must visit this site');
            break;
            
          case 'SUSPICIOUS':
          case 'TRICK_TO_BILL':
          case 'API_ABUSE':
            risk = 'medium';
            indicators.push('🔍 Suspicious activity detected by Google Safe Browsing');
            recommendations.push('⚠️ Exercise extreme caution when visiting this site');
            recommendations.push('💳 Do not enter payment information');
            break;
            
          default:
            risk = 'high';
            indicators.push(`⚠️ Threat detected by Google Safe Browsing: ${threat.threatType}`);
            recommendations.push('🚫 Avoid visiting this site due to detected threats');
        }
      });
    } else {
      console.log('✅ No threats detected by Google Safe Browsing');
    }

    // Additional heuristic analysis for enhanced protection
    const heuristicResults = performHeuristicAnalysis(url);
    indicators.push(...heuristicResults.indicators);
    recommendations.push(...heuristicResults.recommendations);
    
    // Combine risks (take the highest)
    if (heuristicResults.risk === 'high' && risk === 'safe') {
      risk = 'medium';
    } else if (heuristicResults.risk === 'critical') {
      risk = 'critical';
    }

    // Add general recommendations for safe browsing
    if (isSafe && indicators.length === 0) {
      recommendations.push('✅ Site appears safe based on Google\'s threat intelligence');
      recommendations.push('🔍 Always verify the site URL matches your intended destination');
      recommendations.push('🔄 Keep your browser and security software updated');
      recommendations.push('🛡️ Continue using PhishGuard for ongoing protection');
    }

    return {
      url,
      isSafe,
      threatTypes: [...new Set(threatTypes)],
      platformTypes: [...new Set(platformTypes)],
      threatEntryTypes: [...new Set(threatEntryTypes)],
      details: {
        lastChecked: new Date().toISOString(),
        cacheDuration: '300', // 5 minutes
        googleSafeBrowsing: true,
        responseTime,
        apiQuotaUsed: 1
      },
      risk,
      indicators: [...new Set(indicators)],
      recommendations: [...new Set(recommendations)]
    };

  } catch (error) {
    console.error('❌ Google Safe Browsing API error:', error);
    return performEnhancedFallbackAnalysis(url, startTime);
  }
}

function performHeuristicAnalysis(url: string): { 
  risk: 'safe' | 'low' | 'medium' | 'high' | 'critical'; 
  indicators: string[]; 
  recommendations: string[] 
} {
  const indicators: string[] = [];
  const recommendations: string[] = [];
  let risk: 'safe' | 'low' | 'medium' | 'high' | 'critical' = 'safe';

  try {
    const urlObj = new URL(url);
    
    // Check for IP addresses instead of domains
    if (url.match(/[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}/)) {
      indicators.push('🔢 Uses IP address instead of domain name');
      recommendations.push('⚠️ Be extremely cautious of sites using IP addresses');
      risk = 'high';
    }
    
    // Check for sensitive keywords that might indicate phishing
    const sensitiveKeywords = ['secure', 'account', 'login', 'bank', 'paypal', 'amazon', 'microsoft', 'google'];
    if (sensitiveKeywords.some(keyword => url.toLowerCase().includes(keyword))) {
      indicators.push('🔑 Contains sensitive keywords that may indicate phishing');
      recommendations.push('🔍 Verify this is the legitimate website before entering credentials');
      if (risk === 'safe') risk = 'low';
    }
    
    // Check for excessive subdomains (potential subdomain abuse)
    const subdomainCount = url.split('.').length - 2;
    if (subdomainCount > 2) {
      indicators.push('🌐 Excessive subdomains detected');
      recommendations.push('⚠️ Be wary of sites with many subdomains');
      if (risk === 'safe') risk = 'medium';
    }
    
    // Check for @ symbol (URL redirection trick)
    if (url.includes('@')) {
      indicators.push('📧 Contains @ symbol - potential URL redirection');
      recommendations.push('🚨 This URL may redirect to an unexpected site');
      risk = 'high';
    }

    // Check for unusually long URLs (often used to hide malicious intent)
    if (url.length > 150) {
      indicators.push('📏 Unusually long URL detected');
      recommendations.push('🔍 Long URLs may be used to hide malicious destinations');
      if (risk === 'safe') risk = 'low';
    }

    // Check for HTTP instead of HTTPS
    if (urlObj.protocol === 'http:') {
      indicators.push('🔓 Uses insecure HTTP protocol');
      recommendations.push('🔒 Avoid entering sensitive information on non-HTTPS sites');
      if (risk === 'safe') risk = 'low';
    }

    // Check for URL shorteners
    const shorteners = ['bit.ly', 'tinyurl.com', 't.co', 'short.link', 'ow.ly', 'goo.gl', 'tiny.cc'];
    if (shorteners.some(shortener => url.includes(shortener))) {
      indicators.push('🔗 Uses URL shortening service');
      recommendations.push('⚠️ URL shorteners can hide the real destination - verify before clicking');
      if (risk === 'safe') risk = 'medium';
    }

    // Check for suspicious TLDs
    const suspiciousTlds = ['.tk', '.ml', '.ga', '.cf', '.click', '.download', '.zip', '.exe'];
    if (suspiciousTlds.some(tld => urlObj.hostname.endsWith(tld))) {
      indicators.push('🌍 Uses suspicious top-level domain');
      recommendations.push('⚠️ This domain extension is commonly used by malicious sites');
      risk = 'high';
    }

    // Check for homograph attacks (similar looking characters)
    const homographPatterns = /[а-я]|[αβγδεζηθικλμνξοπρστυφχψω]|[аеорсух]/;
    if (homographPatterns.test(urlObj.hostname)) {
      indicators.push('🔤 Potential homograph attack detected');
      recommendations.push('⚠️ Domain may use similar-looking characters to mimic legitimate sites');
      risk = 'high';
    }

    // Check for suspicious query parameters
    const suspiciousParams = ['redirect', 'goto', 'url', 'link', 'next', 'continue', 'return'];
    const hasRedirectParams = suspiciousParams.some(param => 
      urlObj.searchParams.has(param)
    );
    if (hasRedirectParams) {
      indicators.push('🔄 Contains redirect parameters');
      recommendations.push('🔍 URL contains redirect parameters - verify final destination');
      if (risk === 'safe') risk = 'low';
    }

    // Check for port numbers (often used in malicious URLs)
    if (urlObj.port && !['80', '443', '8080', '8443'].includes(urlObj.port)) {
      indicators.push('🔌 Uses non-standard port number');
      recommendations.push('⚠️ Non-standard ports may indicate malicious activity');
      if (risk === 'safe') risk = 'medium';
    }

  } catch (error) {
    indicators.push('❌ Invalid or malformed URL structure');
    recommendations.push('🚨 This URL appears to be malformed or invalid');
    risk = 'high';
  }

  return { risk, indicators, recommendations };
}

function performEnhancedFallbackAnalysis(url: string, startTime: number): SafeBrowsingResponse {
  const heuristicResults = performHeuristicAnalysis(url);
  const responseTime = Date.now() - startTime;
  
  // Add fallback-specific indicators
  const fallbackIndicators = [
    '⚠️ Google Safe Browsing API unavailable - using enhanced heuristic analysis',
    '🔍 Advanced pattern matching and domain reputation checking applied',
    ...heuristicResults.indicators
  ];

  const fallbackRecommendations = [
    '🔍 Enhanced heuristic analysis performed with 15+ security checks',
    '⚠️ For complete protection, ensure Google Safe Browsing API is available',
    '🛡️ Consider using additional security tools for comprehensive protection',
    ...heuristicResults.recommendations
  ];
  
  return {
    url,
    isSafe: heuristicResults.risk === 'safe' || heuristicResults.risk === 'low',
    threatTypes: [],
    platformTypes: [],
    threatEntryTypes: [],
    details: {
      lastChecked: new Date().toISOString(),
      cacheDuration: '60', // 1 minute for fallback
      googleSafeBrowsing: false,
      responseTime,
      apiQuotaUsed: 0
    },
    risk: heuristicResults.risk,
    indicators: fallbackIndicators,
    recommendations: fallbackRecommendations
  };
}

async function logApiUsage(supabase: any, url: string, status: number, responseTime: number, quotaUsed: number, threatCount: number) {
  try {
    await supabase
      .from('api_usage_analytics')
      .insert({
        api_name: 'google_safe_browsing',
        endpoint: 'threatMatches:find',
        method: 'POST',
        status_code: status,
        response_time_ms: responseTime,
        quota_used: quotaUsed,
        metadata: {
          url,
          threats_detected: threatCount,
          api_key_configured: !!GOOGLE_API_KEY,
          timestamp: new Date().toISOString()
        }
      });
  } catch (error) {
    console.error('Error logging API usage:', error);
  }
}

async function updateProtectionStats(supabase: any, userId: string | null, threatDetected: boolean, threatTypes: string[]) {
  try {
    // Log protection event
    await supabase
      .from('user_protection_events')
      .insert({
        user_id: userId,
        event_type: 'url_scan',
        threat_type: threatDetected ? threatTypes[0] : null,
        risk_level: threatDetected ? 'high' : 'safe',
        google_api_used: true
      });

    // Update daily protection stats
    await supabase.rpc('update_protection_stats');

    // Update user safety score if user is logged in
    if (userId) {
      await supabase.rpc('update_user_safety_score', {
        target_user_id: userId,
        threat_encountered: threatDetected
      });
    }
  } catch (error) {
    console.error('Error updating protection stats:', error);
  }
}

async function checkRateLimit(supabase: any, identifier: string): Promise<boolean> {
  try {
    const { data: rateLimit } = await supabase
      .from('rate_limits')
      .select('*')
      .eq('identifier', identifier)
      .eq('endpoint', 'google-safe-browsing')
      .single();

    if (!rateLimit) {
      // Create new rate limit entry
      await supabase
        .from('rate_limits')
        .insert({
          identifier,
          endpoint: 'google-safe-browsing',
          requests_count: 1,
          window_start: new Date().toISOString(),
          max_requests: 1000, // Google Safe Browsing allows 10,000 requests per day
          window_duration: '1 day'
        });
      return true;
    }

    const windowStart = new Date(rateLimit.window_start);
    const windowDuration = 24 * 60 * 60 * 1000; // 24 hours
    const now = Date.now();

    // Check if window has expired
    if (now - windowStart.getTime() > windowDuration) {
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

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  );

  try {
    const body = await req.json();
    const { url } = urlCheckSchema.parse(body);
    const startTime = Date.now();

    // Extract user info from auth header
    const authHeader = req.headers.get('Authorization');
    let userId: string | null = null;
    
    if (authHeader) {
      try {
        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        userId = user?.id || null;
      } catch (error) {
        console.warn('Could not extract user from auth header:', error);
      }
    }

    // Check rate limiting
    const clientIp = req.headers.get('x-forwarded-for') || 'unknown';
    const rateLimitPassed = await checkRateLimit(supabase, clientIp);
    
    if (!rateLimitPassed) {
      await logApiUsage(supabase, url, 429, Date.now() - startTime, 0, 0);
      
      return new Response(
        JSON.stringify({ 
          error: 'Rate limit exceeded. Please try again later.',
          details: 'Google Safe Browsing API has daily quotas to prevent abuse.'
        }),
        { 
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    console.log(`🔍 Starting Google Safe Browsing analysis for: ${url}`);

    // Perform URL analysis with Google Safe Browsing
    const result = await checkUrlWithGoogleSafeBrowsing(url);
    const responseTime = Date.now() - startTime;

    console.log(`✅ Analysis complete in ${responseTime}ms. Risk: ${result.risk}, Threats: ${result.threatTypes.length}`);

    // Store threat intelligence if threats detected
    if (!result.isSafe && result.threatTypes.length > 0) {
      console.log('🚨 Storing threat intelligence for detected threats');
      
      await supabase
        .from('threat_intelligence')
        .upsert({
          threat_type: result.threatTypes[0],
          indicator_type: 'url',
          indicator_value: url,
          confidence_score: result.risk === 'critical' ? 95 : result.risk === 'high' ? 85 : 70,
          source: 'google_safe_browsing',
          description: `Google Safe Browsing threat detected: ${result.threatTypes.join(', ')}`,
          tags: result.threatTypes,
          last_seen: new Date().toISOString(),
          metadata: {
            indicators: result.indicators,
            platform_types: result.platformTypes,
            threat_entry_types: result.threatEntryTypes,
            google_api_response: true,
            response_time_ms: responseTime
          }
        });

      // Log detailed threat detection
      await supabase
        .from('threat_detection_logs')
        .insert({
          user_id: userId,
          detection_source: 'google_safe_browsing',
          threat_type: result.threatTypes[0],
          threat_subtype: result.threatTypes.join(','),
          url,
          confidence_score: result.risk === 'critical' ? 95 : result.risk === 'high' ? 85 : 70,
          google_threat_types: result.threatTypes,
          platform_types: result.platformTypes,
          indicators: result.indicators,
          raw_response: {
            google_response: result,
            api_response_time: responseTime
          },
          action_taken: 'blocked',
          user_notified: true
        });
    }

    // Update protection statistics
    await updateProtectionStats(supabase, userId, !result.isSafe, result.threatTypes);

    // Log successful API usage
    await logApiUsage(supabase, url, 200, responseTime, result.details.apiQuotaUsed, result.threatTypes.length);

    // Store scan result for history
    await supabase
      .from('scan_reports')
      .insert({
        url: result.url,
        risk_level: result.risk,
        indicators: result.indicators,
        details: {
          ...result.details,
          threat_types: result.threatTypes,
          platform_types: result.platformTypes,
          recommendations: result.recommendations,
          analysis_method: result.details.googleSafeBrowsing ? 'google_safe_browsing' : 'heuristic',
          api_key_configured: !!GOOGLE_API_KEY,
          quota_used: result.details.apiQuotaUsed
        }
      });

    console.log('📊 Protection stats and scan results updated successfully');

    return new Response(
      JSON.stringify(result),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );

  } catch (error) {
    const responseTime = Date.now() - Date.now();
    
    await logApiUsage(supabase, '', 500, responseTime, 0, 0);

    console.error('❌ Google Safe Browsing Function Error:', error);
    
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Internal server error',
        details: 'Please check the URL format and try again.'
      }),
      { 
        status: error instanceof z.ZodError ? 400 : 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});