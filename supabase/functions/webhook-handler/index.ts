import { createClient } from 'npm:@supabase/supabase-js@2.40.0';
import { createHmac } from 'node:crypto';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Webhook-Signature',
};

interface WebhookPayload {
  event: string;
  data: Record<string, unknown>;
  timestamp: string;
}

async function verifySignature(signature: string, payload: string, secret: string): Promise<boolean> {
  const hmac = createHmac('sha256', secret);
  const calculatedSignature = hmac.update(payload).digest('hex');
  return signature === calculatedSignature;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const signature = req.headers.get('X-Webhook-Signature');
    if (!signature) {
      throw new Error('Missing webhook signature');
    }

    const payload = await req.text();
    const webhookId = req.headers.get('X-Webhook-ID');

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Get webhook configuration
    const { data: webhook, error: webhookError } = await supabase
      .from('webhooks')
      .select('*')
      .eq('id', webhookId)
      .single();

    if (webhookError || !webhook) {
      throw new Error('Invalid webhook ID');
    }

    // Verify signature
    const isValid = await verifySignature(signature, payload, webhook.secret_key);
    if (!isValid) {
      throw new Error('Invalid webhook signature');
    }

    const event: WebhookPayload = JSON.parse(payload);

    // Create real-time alert
    await supabase
      .from('real_time_alerts')
      .insert({
        user_id: webhook.user_id,
        type: event.event,
        severity: 'info',
        message: `Webhook event received: ${event.event}`,
        data: event.data,
      });

    // Update webhook last triggered timestamp
    await supabase
      .from('webhooks')
      .update({ last_triggered_at: new Date().toISOString() })
      .eq('id', webhookId);

    return new Response(
      JSON.stringify({ success: true }),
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
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});