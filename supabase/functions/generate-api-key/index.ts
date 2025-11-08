import { createClient } from 'npm:@supabase/supabase-js@2.40.0';
import { randomBytes } from 'node:crypto';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, userId } = await req.json();

    if (!name || !userId) {
      throw new Error('Name and user ID are required');
    }

    // Generate API key
    const key = `pk_${randomBytes(32).toString('hex')}`;

    // Initialize Supabase client
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Store API key
    const { error: dbError } = await supabase
      .from('api_keys')
      .insert({
        user_id: userId,
        name,
        key,
      });

    if (dbError) throw dbError;

    // Create notification
    await supabase
      .from('notifications')
      .insert({
        user_id: userId,
        title: 'New API Key Generated',
        message: `API key "${name}" has been created successfully.`,
        type: 'info',
      });

    return new Response(
      JSON.stringify({ key }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );

  } catch (error) {
    console.error('Error generating API key:', error);

    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Failed to generate API key' 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    );
  }
});