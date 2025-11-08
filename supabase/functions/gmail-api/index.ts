import { createClient } from 'npm:@supabase/supabase-js@2.40.0';
import { z } from 'npm:zod@3.22.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

// Gmail API schemas
const authUrlSchema = z.object({
  userId: z.string().uuid(),
  redirectUri: z.string().url().optional()
});

const tokenExchangeSchema = z.object({
  code: z.string(),
  userId: z.string().uuid(),
  redirectUri: z.string().url().optional()
});

const emailAnalysisSchema = z.object({
  userId: z.string().uuid(),
  messageId: z.string().optional(),
  maxResults: z.number().min(1).max(50).default(10)
});

interface EmailSafetyResult {
  messageId: string;
  subject: string;
  sender: string;
  snippet: string;
  safetyStatus: 'SAFE' | 'UNSAFE' | 'SUSPICIOUS';
  riskScore: number;
  phishingIndicators: string[];
  suspiciousUrls: string[];
  analysisDetails: Record<string, any>;
}

// Phishing detection patterns
const PHISHING_PATTERNS = [
  // Urgent/threatening language
  { pattern: /urgent|immediate|action required|suspend|expire|verify now|act now/i, weight: 15, reason: 'Uses urgent or threatening language' },
  { pattern: /account.*suspend|account.*lock|account.*close|account.*block/i, weight: 20, reason: 'Threatens account suspension' },
  { pattern: /verify.*account|verify.*identity|verify.*information|confirm.*account/i, weight: 18, reason: 'Requests account verification' },
  
  // Financial/security keywords
  { pattern: /bank|credit card|paypal|payment|billing|invoice|refund/i, weight: 12, reason: 'Contains financial keywords' },
  { pattern: /security.*alert|security.*breach|security.*update|unauthorized.*access/i, weight: 16, reason: 'Claims security issues' },
  { pattern: /password.*expire|password.*reset|password.*update|change.*password/i, weight: 14, reason: 'Password-related requests' },
  
  // Generic greetings (lack of personalization)
  { pattern: /dear.*customer|dear.*user|dear.*sir|dear.*madam|valued.*customer/i, weight: 8, reason: 'Uses generic greeting' },
  
  // Reward/prize scams
  { pattern: /congratulations|winner|prize|lottery|reward|gift card|free.*money/i, weight: 12, reason: 'Prize or reward claims' },
  { pattern: /claim.*prize|claim.*reward|click.*here.*win|you.*won/i, weight: 15, reason: 'Prize claiming requests' },
  
  // Technical indicators
  { pattern: /click.*here|click.*below|download.*attachment|open.*file/i, weight: 10, reason: 'Suspicious call-to-action' },
  { pattern: /limited.*time|expires.*today|expires.*soon|act.*quickly/i, weight: 12, reason: 'Creates false urgency' },
  
  // Suspicious sender patterns
  { pattern: /@.*@|@.*\d{3,}|[0-9]+@|noreply.*\d+/i, weight: 16, reason: 'Suspicious sender address pattern' },
  
  // Social engineering
  { pattern: /help.*us|assist.*us|cooperation|confidential|sensitive.*information/i, weight: 10, reason: 'Social engineering language' },
  { pattern: /tax.*refund|irs.*refund|government.*refund|stimulus.*payment/i, weight: 18, reason: 'Government impersonation' }
];

// URL extraction regex
const URL_REGEX = /(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+|[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(?:\/[^\s<>"']*)?)/gi;

// Suspicious domains and patterns
const SUSPICIOUS_DOMAIN_PATTERNS = [
  /bit\.ly|tinyurl|t\.co|short\.link|ow\.ly|goo\.gl/i, // URL shorteners
  /[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}/, // IP addresses
  /.*-.*-.*-.*\./, // Multiple hyphens
  /.*\d{3,}.*/, // Many numbers in domain
  /.*secure.*bank.*|.*bank.*secure.*|.*paypal.*secure.*/i, // Fake banking
];

async function getGoogleAuthUrl(userId: string, redirectUri?: string): Promise<string> {
  const clientId = Deno.env.get('GOOGLE_CLIENT_ID');
  const defaultRedirectUri = Deno.env.get('GOOGLE_REDIRECT_URI') || 'http://localhost:5173/auth/callback';
  
  if (!clientId) {
    throw new Error('Google Client ID not configured');
  }

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri || defaultRedirectUri,
    response_type: 'code',
    scope: 'https://www.googleapis.com/auth/gmail.readonly',
    access_type: 'offline',
    prompt: 'consent',
    state: userId // Pass user ID in state for security
  });

  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

async function exchangeCodeForTokens(code: string, userId: string, redirectUri?: string) {
  const clientId = Deno.env.get('GOOGLE_CLIENT_ID');
  const clientSecret = Deno.env.get('GOOGLE_CLIENT_SECRET');
  const defaultRedirectUri = Deno.env.get('GOOGLE_REDIRECT_URI') || 'http://localhost:5173/auth/callback';

  if (!clientId || !clientSecret) {
    throw new Error('Google OAuth credentials not configured');
  }

  const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      grant_type: 'authorization_code',
      redirect_uri: redirectUri || defaultRedirectUri,
    }),
  });

  if (!tokenResponse.ok) {
    const errorData = await tokenResponse.text();
    throw new Error(`Token exchange failed: ${errorData}`);
  }

  const tokens = await tokenResponse.json();
  
  // Store tokens in database
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  );

  const expiresAt = new Date(Date.now() + (tokens.expires_in * 1000));

  await supabase
    .from('gmail_oauth_tokens')
    .upsert({
      user_id: userId,
      access_token: tokens.access_token,
      refresh_token: tokens.refresh_token,
      expires_at: expiresAt.toISOString(),
      scope: tokens.scope || 'https://www.googleapis.com/auth/gmail.readonly',
      updated_at: new Date().toISOString()
    });

  return tokens;
}

async function refreshAccessToken(refreshToken: string): Promise<string> {
  const clientId = Deno.env.get('GOOGLE_CLIENT_ID');
  const clientSecret = Deno.env.get('GOOGLE_CLIENT_SECRET');

  if (!clientId || !clientSecret) {
    throw new Error('Google OAuth credentials not configured');
  }

  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: 'refresh_token',
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to refresh access token');
  }

  const data = await response.json();
  return data.access_token;
}

async function getValidAccessToken(userId: string): Promise<string> {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  );

  const { data: tokenData, error } = await supabase
    .from('gmail_oauth_tokens')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error || !tokenData) {
    throw new Error('No Gmail authorization found. Please authorize Gmail access first.');
  }

  // Check if token is expired
  const expiresAt = new Date(tokenData.expires_at);
  const now = new Date();

  if (now >= expiresAt) {
    if (!tokenData.refresh_token) {
      throw new Error('Access token expired and no refresh token available. Please re-authorize.');
    }

    // Refresh the token
    const newAccessToken = await refreshAccessToken(tokenData.refresh_token);
    const newExpiresAt = new Date(Date.now() + (3600 * 1000)); // 1 hour

    // Update token in database
    await supabase
      .from('gmail_oauth_tokens')
      .update({
        access_token: newAccessToken,
        expires_at: newExpiresAt.toISOString(),
        updated_at: new Date().toISOString()
      })
      .eq('id', tokenData.id);

    return newAccessToken;
  }

  return tokenData.access_token;
}

async function fetchGmailMessages(accessToken: string, maxResults: number = 10): Promise<any[]> {
  const response = await fetch(
    `https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=${maxResults}&q=in:inbox`,
    {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Gmail API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data.messages || [];
}

async function fetchEmailDetails(accessToken: string, messageId: string): Promise<any> {
  const response = await fetch(
    `https://gmail.googleapis.com/gmail/v1/users/me/messages/${messageId}?format=full`,
    {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch email details: ${response.status}`);
  }

  return await response.json();
}

function extractEmailContent(emailData: any): {
  subject: string;
  sender: string;
  snippet: string;
  body: string;
  headers: Record<string, string>;
} {
  const headers = emailData.payload.headers.reduce((acc: any, header: any) => {
    acc[header.name.toLowerCase()] = header.value;
    return acc;
  }, {});

  let body = '';
  
  // Extract body from email parts
  function extractBody(part: any): string {
    if (part.mimeType === 'text/plain' || part.mimeType === 'text/html') {
      if (part.body.data) {
        return atob(part.body.data.replace(/-/g, '+').replace(/_/g, '/'));
      }
    }
    
    if (part.parts) {
      return part.parts.map(extractBody).join(' ');
    }
    
    return '';
  }

  body = extractBody(emailData.payload);

  return {
    subject: headers.subject || '',
    sender: headers.from || '',
    snippet: emailData.snippet || '',
    body,
    headers
  };
}

async function checkUrlWithGoogleSafeBrowsing(url: string): Promise<{
  isSafe: boolean;
  threatTypes: string[];
  riskLevel: 'safe' | 'low' | 'medium' | 'high' | 'critical';
}> {
  const apiKey = Deno.env.get('GOOGLE_SAFE_BROWSING_API_KEY');
  
  if (!apiKey) {
    console.warn('Google Safe Browsing API key not configured');
    return { isSafe: true, threatTypes: [], riskLevel: 'safe' };
  }

  try {
    const requestBody = {
      client: {
        clientId: 'phishguard-gmail-scanner',
        clientVersion: '1.0.0'
      },
      threatInfo: {
        threatTypes: ['MALWARE', 'SOCIAL_ENGINEERING', 'UNWANTED_SOFTWARE', 'POTENTIALLY_HARMFUL_APPLICATION'],
        platformTypes: ['ANY_PLATFORM'],
        threatEntryTypes: ['URL'],
        threatEntries: [{ url }]
      }
    };

    const response = await fetch(
      `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      }
    );

    if (!response.ok) {
      console.error(`Google Safe Browsing API error: ${response.status}`);
      return { isSafe: true, threatTypes: [], riskLevel: 'safe' };
    }

    const data = await response.json();
    const threats = data.matches || [];
    
    if (threats.length === 0) {
      return { isSafe: true, threatTypes: [], riskLevel: 'safe' };
    }

    const threatTypes = threats.map((threat: any) => threat.threatType);
    let riskLevel: 'safe' | 'low' | 'medium' | 'high' | 'critical' = 'medium';

    if (threatTypes.includes('MALWARE') || threatTypes.includes('POTENTIALLY_HARMFUL_APPLICATION')) {
      riskLevel = 'critical';
    } else if (threatTypes.includes('SOCIAL_ENGINEERING')) {
      riskLevel = 'high';
    } else if (threatTypes.includes('UNWANTED_SOFTWARE')) {
      riskLevel = 'medium';
    }

    return { isSafe: false, threatTypes, riskLevel };
  } catch (error) {
    console.error('Google Safe Browsing check failed:', error);
    return { isSafe: true, threatTypes: [], riskLevel: 'safe' };
  }
}

async function analyzeEmailSafety(emailContent: {
  subject: string;
  sender: string;
  snippet: string;
  body: string;
  headers: Record<string, string>;
}): Promise<EmailSafetyResult> {
  const { subject, sender, snippet, body, headers } = emailContent;
  const fullText = `${subject} ${snippet} ${body}`.toLowerCase();
  
  let riskScore = 0;
  const phishingIndicators: string[] = [];
  const suspiciousUrls: string[] = [];
  const analysisDetails: Record<string, any> = {
    patternsChecked: PHISHING_PATTERNS.length,
    urlsFound: 0,
    headerAnalysis: {},
    contentAnalysis: {}
  };

  // Analyze against phishing patterns
  for (const pattern of PHISHING_PATTERNS) {
    if (pattern.pattern.test(fullText)) {
      riskScore += pattern.weight;
      phishingIndicators.push(pattern.reason);
    }
  }

  // Extract and analyze URLs
  const urls = fullText.match(URL_REGEX) || [];
  analysisDetails.urlsFound = urls.length;

  for (const url of urls) {
    try {
      // Clean up the URL
      const cleanUrl = url.replace(/[<>"']/g, '');
      
      // Check against suspicious domain patterns
      for (const pattern of SUSPICIOUS_DOMAIN_PATTERNS) {
        if (pattern.test(cleanUrl)) {
          suspiciousUrls.push(cleanUrl);
          riskScore += 15;
          phishingIndicators.push(`Suspicious URL pattern: ${cleanUrl}`);
          break;
        }
      }

      // Check with Google Safe Browsing
      const safeBrowsingResult = await checkUrlWithGoogleSafeBrowsing(cleanUrl);
      if (!safeBrowsingResult.isSafe) {
        suspiciousUrls.push(cleanUrl);
        riskScore += safeBrowsingResult.riskLevel === 'critical' ? 30 : 
                    safeBrowsingResult.riskLevel === 'high' ? 25 : 
                    safeBrowsingResult.riskLevel === 'medium' ? 15 : 10;
        phishingIndicators.push(`Google Safe Browsing threat detected in URL: ${cleanUrl}`);
        analysisDetails.googleSafeBrowsingThreats = safeBrowsingResult.threatTypes;
      }
    } catch (error) {
      console.error('Error analyzing URL:', url, error);
    }
  }

  // Header analysis
  const spfPass = headers['authentication-results']?.includes('spf=pass');
  const dkimPass = headers['authentication-results']?.includes('dkim=pass');
  const dmarcPass = headers['authentication-results']?.includes('dmarc=pass');

  analysisDetails.headerAnalysis = {
    spf: spfPass ? 'pass' : 'fail',
    dkim: dkimPass ? 'pass' : 'fail',
    dmarc: dmarcPass ? 'pass' : 'fail'
  };

  if (!spfPass) {
    riskScore += 10;
    phishingIndicators.push('SPF authentication failed');
  }
  if (!dkimPass) {
    riskScore += 8;
    phishingIndicators.push('DKIM signature invalid');
  }
  if (!dmarcPass) {
    riskScore += 12;
    phishingIndicators.push('DMARC policy not satisfied');
  }

  // Sender analysis
  if (sender.includes('noreply') && riskScore > 0) {
    riskScore += 5;
    phishingIndicators.push('No-reply sender with suspicious content');
  }

  // Determine safety status
  let safetyStatus: 'SAFE' | 'UNSAFE' | 'SUSPICIOUS';
  if (riskScore >= 40) {
    safetyStatus = 'UNSAFE';
  } else if (riskScore >= 20) {
    safetyStatus = 'SUSPICIOUS';
  } else {
    safetyStatus = 'SAFE';
  }

  analysisDetails.contentAnalysis = {
    totalRiskScore: riskScore,
    phishingPatternsFound: phishingIndicators.length,
    suspiciousUrlsFound: suspiciousUrls.length
  };

  return {
    messageId: '', // Will be set by caller
    subject,
    sender,
    snippet,
    safetyStatus,
    riskScore: Math.min(100, riskScore),
    phishingIndicators,
    suspiciousUrls,
    analysisDetails
  };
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
  const path = url.pathname.replace('/gmail-api/', '');

  try {
    switch (path) {
      case 'auth-url':
        if (req.method === 'POST') {
          const body = await req.json();
          const { userId, redirectUri } = authUrlSchema.parse(body);
          
          const authUrl = await getGoogleAuthUrl(userId, redirectUri);
          
          return new Response(
            JSON.stringify({ authUrl }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        break;

      case 'exchange-token':
        if (req.method === 'POST') {
          const body = await req.json();
          const { code, userId, redirectUri } = tokenExchangeSchema.parse(body);
          
          const tokens = await exchangeCodeForTokens(code, userId, redirectUri);
          
          return new Response(
            JSON.stringify({ success: true, tokens }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        break;

      case 'analyze-emails':
        if (req.method === 'POST') {
          const body = await req.json();
          const { userId, messageId, maxResults } = emailAnalysisSchema.parse(body);
          
          // Get valid access token
          const accessToken = await getValidAccessToken(userId);
          
          // Update sync status
          await supabase
            .from('gmail_sync_status')
            .upsert({
              user_id: userId,
              sync_status: 'syncing',
              updated_at: new Date().toISOString()
            });

          let emailsToAnalyze: any[] = [];
          
          if (messageId) {
            // Analyze specific email
            const emailDetails = await fetchEmailDetails(accessToken, messageId);
            emailsToAnalyze = [emailDetails];
          } else {
            // Fetch latest emails
            const messages = await fetchGmailMessages(accessToken, maxResults);
            
            // Get details for each message
            for (const message of messages) {
              try {
                const details = await fetchEmailDetails(accessToken, message.id);
                emailsToAnalyze.push(details);
              } catch (error) {
                console.error(`Error fetching email ${message.id}:`, error);
              }
            }
          }

          const analysisResults: EmailSafetyResult[] = [];
          let threatsDetected = 0;

          // Analyze each email
          for (const email of emailsToAnalyze) {
            try {
              const emailContent = extractEmailContent(email);
              const analysis = await analyzeEmailSafety(emailContent);
              analysis.messageId = email.id;
              
              if (analysis.safetyStatus === 'UNSAFE') {
                threatsDetected++;
              }

              // Store analysis result
              await supabase
                .from('email_analysis_results')
                .insert({
                  user_id: userId,
                  gmail_message_id: email.id,
                  subject: analysis.subject,
                  sender: analysis.sender,
                  snippet: analysis.snippet,
                  safety_status: analysis.safetyStatus,
                  risk_score: analysis.riskScore,
                  phishing_indicators: analysis.phishingIndicators,
                  suspicious_urls: analysis.suspiciousUrls,
                  analysis_details: analysis.analysisDetails
                });

              analysisResults.push(analysis);
            } catch (error) {
              console.error(`Error analyzing email ${email.id}:`, error);
            }
          }

          // Update sync status
          await supabase
            .from('gmail_sync_status')
            .upsert({
              user_id: userId,
              last_sync_at: new Date().toISOString(),
              sync_status: 'completed',
              emails_processed: emailsToAnalyze.length,
              threats_detected: threatsDetected,
              updated_at: new Date().toISOString()
            });

          // Create alert if threats detected
          if (threatsDetected > 0) {
            await supabase
              .from('real_time_alerts')
              .insert({
                user_id: userId,
                type: 'gmail_threats_detected',
                severity: threatsDetected > 3 ? 'high' : 'medium',
                message: `${threatsDetected} potentially unsafe emails detected in your Gmail inbox`,
                data: {
                  threats_count: threatsDetected,
                  emails_analyzed: emailsToAnalyze.length,
                  analysis_timestamp: new Date().toISOString()
                }
              });
          }

          return new Response(
            JSON.stringify({
              success: true,
              results: analysisResults,
              summary: {
                totalAnalyzed: emailsToAnalyze.length,
                threatsDetected,
                safeEmails: emailsToAnalyze.length - threatsDetected
              }
            }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        break;

      case 'sync-status':
        if (req.method === 'GET') {
          const userId = url.searchParams.get('userId');
          if (!userId) {
            throw new Error('User ID required');
          }

          const { data: syncStatus } = await supabase
            .from('gmail_sync_status')
            .select('*')
            .eq('user_id', userId)
            .single();

          const { data: recentAnalysis } = await supabase
            .from('email_analysis_results')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false })
            .limit(10);

          return new Response(
            JSON.stringify({
              syncStatus: syncStatus || null,
              recentAnalysis: recentAnalysis || []
            }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        break;

      case 'revoke-access':
        if (req.method === 'POST') {
          const { userId } = await req.json();
          
          // Delete stored tokens
          await supabase
            .from('gmail_oauth_tokens')
            .delete()
            .eq('user_id', userId);

          return new Response(
            JSON.stringify({ success: true, message: 'Gmail access revoked' }),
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
      JSON.stringify({ error: 'Method not allowed' }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Gmail API Error:', error);
    
    // Update sync status to error if applicable
    if (path === 'analyze-emails') {
      try {
        const body = await req.json();
        const { userId } = body;
        await supabase
          .from('gmail_sync_status')
          .upsert({
            user_id: userId,
            sync_status: 'error',
            updated_at: new Date().toISOString()
          });
      } catch (e) {
        console.error('Error updating sync status:', e);
      }
    }
    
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