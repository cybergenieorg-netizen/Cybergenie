import { createClient } from 'npm:@supabase/supabase-js@2.40.0';
import { z } from 'npm:zod@3.22.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

// Email notification schema
const emailNotificationSchema = z.object({
  type: z.enum(['security_alert', 'threat_detected', 'user_activity', 'system_update', 'engagement_report']),
  recipient: z.string().email(),
  data: z.object({
    subject: z.string(),
    message: z.string(),
    priority: z.enum(['low', 'medium', 'high', 'critical']).default('medium'),
    metadata: z.record(z.any()).optional()
  })
});

// Email templates
const emailTemplates = {
  security_alert: {
    subject: (data: any) => `🚨 Security Alert: ${data.alertType}`,
    html: (data: any) => `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #dc2626, #ef4444); color: white; padding: 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">🚨 Security Alert</h1>
        </div>
        <div style="padding: 20px; background: #f9fafb;">
          <h2 style="color: #dc2626;">${data.alertType}</h2>
          <p style="font-size: 16px; line-height: 1.6;">${data.message}</p>
          ${data.details ? `<div style="background: white; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <h3>Details:</h3>
            <pre style="background: #f3f4f6; padding: 10px; border-radius: 4px; overflow-x: auto;">${JSON.stringify(data.details, null, 2)}</pre>
          </div>` : ''}
          <div style="margin-top: 20px; padding: 15px; background: #fef3c7; border-radius: 8px;">
            <h3 style="color: #d97706;">Recommended Actions:</h3>
            <ul style="margin: 10px 0;">
              <li>Review your recent activity</li>
              <li>Change your passwords if necessary</li>
              <li>Enable two-factor authentication</li>
              <li>Contact support if you need assistance</li>
            </ul>
          </div>
        </div>
        <div style="background: #374151; color: white; padding: 15px; text-align: center;">
          <p style="margin: 0; font-size: 14px;">PhishGuard Security Team</p>
        </div>
      </div>
    `
  },
  threat_detected: {
    subject: (data: any) => `⚠️ Threat Detected: ${data.threatType}`,
    html: (data: any) => `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #f59e0b, #d97706); color: white; padding: 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">⚠️ Threat Detected</h1>
        </div>
        <div style="padding: 20px; background: #f9fafb;">
          <h2 style="color: #d97706;">${data.threatType}</h2>
          <p style="font-size: 16px; line-height: 1.6;">${data.message}</p>
          ${data.url ? `<div style="background: white; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <h3>Suspicious URL:</h3>
            <code style="background: #f3f4f6; padding: 5px; border-radius: 4px; word-break: break-all;">${data.url}</code>
          </div>` : ''}
          ${data.indicators ? `<div style="background: white; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <h3>Threat Indicators:</h3>
            <ul>
              ${data.indicators.map((indicator: string) => `<li>${indicator}</li>`).join('')}
            </ul>
          </div>` : ''}
        </div>
        <div style="background: #374151; color: white; padding: 15px; text-align: center;">
          <p style="margin: 0; font-size: 14px;">Stay safe with PhishGuard</p>
        </div>
      </div>
    `
  },
  user_activity: {
    subject: (data: any) => `📊 User Activity Report - ${data.period}`,
    html: (data: any) => `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: white; padding: 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">📊 Activity Report</h1>
        </div>
        <div style="padding: 20px; background: #f9fafb;">
          <h2 style="color: #1d4ed8;">Your Security Activity (${data.period})</h2>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 20px 0;">
            <div style="background: white; padding: 15px; border-radius: 8px; text-align: center;">
              <h3 style="margin: 0; color: #059669;">${data.scansPerformed || 0}</h3>
              <p style="margin: 5px 0; color: #6b7280;">Scans Performed</p>
            </div>
            <div style="background: white; padding: 15px; border-radius: 8px; text-align: center;">
              <h3 style="margin: 0; color: #dc2626;">${data.threatsBlocked || 0}</h3>
              <p style="margin: 5px 0; color: #6b7280;">Threats Blocked</p>
            </div>
          </div>
          <p style="font-size: 16px; line-height: 1.6;">${data.message}</p>
        </div>
        <div style="background: #374151; color: white; padding: 15px; text-align: center;">
          <p style="margin: 0; font-size: 14px;">Keep up the great security practices!</p>
        </div>
      </div>
    `
  },
  system_update: {
    subject: (data: any) => `🔄 System Update: ${data.updateType}`,
    html: (data: any) => `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #8b5cf6, #7c3aed); color: white; padding: 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">🔄 System Update</h1>
        </div>
        <div style="padding: 20px; background: #f9fafb;">
          <h2 style="color: #7c3aed;">${data.updateType}</h2>
          <p style="font-size: 16px; line-height: 1.6;">${data.message}</p>
          ${data.features ? `<div style="background: white; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <h3>New Features:</h3>
            <ul>
              ${data.features.map((feature: string) => `<li>${feature}</li>`).join('')}
            </ul>
          </div>` : ''}
        </div>
        <div style="background: #374151; color: white; padding: 15px; text-align: center;">
          <p style="margin: 0; font-size: 14px;">PhishGuard Development Team</p>
        </div>
      </div>
    `
  },
  engagement_report: {
    subject: (data: any) => `📈 Engagement Report - ${data.period}`,
    html: (data: any) => `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">📈 Engagement Report</h1>
        </div>
        <div style="padding: 20px; background: #f9fafb;">
          <h2 style="color: #059669;">Platform Engagement (${data.period})</h2>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 20px 0;">
            <div style="background: white; padding: 15px; border-radius: 8px; text-align: center;">
              <h3 style="margin: 0; color: #3b82f6;">${data.activeUsers || 0}</h3>
              <p style="margin: 5px 0; color: #6b7280;">Active Users</p>
            </div>
            <div style="background: white; padding: 15px; border-radius: 8px; text-align: center;">
              <h3 style="margin: 0; color: #8b5cf6;">${data.totalSessions || 0}</h3>
              <p style="margin: 5px 0; color: #6b7280;">Total Sessions</p>
            </div>
          </div>
          <p style="font-size: 16px; line-height: 1.6;">${data.message}</p>
        </div>
        <div style="background: #374151; color: white; padding: 15px; text-align: center;">
          <p style="margin: 0; font-size: 14px;">Thank you for using PhishGuard!</p>
        </div>
      </div>
    `
  }
};

// Send email using a service (you can replace this with your preferred email service)
async function sendEmail(to: string, subject: string, html: string, priority: string) {
  try {
    // Using a mock email service - replace with your actual email service
    // Examples: SendGrid, Mailgun, AWS SES, etc.
    
    const emailData = {
      to,
      subject,
      html,
      priority,
      from: 'noreply@phishguard.com'
    };

    // Mock email sending - replace with actual service
    console.log('Sending email:', emailData);
    
    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return { success: true, messageId: `msg_${Date.now()}` };
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { type, recipient, data } = emailNotificationSchema.parse(body);

    // Get email template
    const template = emailTemplates[type];
    if (!template) {
      throw new Error(`Unknown email template: ${type}`);
    }

    // Generate email content
    const subject = template.subject(data);
    const html = template.html(data);

    // Send email
    const result = await sendEmail(recipient, subject, html, data.priority);

    // Initialize Supabase client
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Log email notification
    await supabase
      .from('email_notifications')
      .insert({
        type,
        recipient,
        subject,
        content: html,
        priority: data.priority,
        status: 'sent',
        message_id: result.messageId,
        metadata: data.metadata
      });

    // Create real-time event
    await supabase
      .from('real_time_events')
      .insert({
        event_type: 'email_sent',
        data: {
          type,
          recipient,
          subject,
          priority: data.priority
        }
      });

    return new Response(
      JSON.stringify({ 
        success: true, 
        messageId: result.messageId,
        message: 'Email notification sent successfully' 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );

  } catch (error) {
    console.error('Error sending email notification:', error);

    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Failed to send email notification' 
      }),
      { 
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});