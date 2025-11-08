import { createClient } from 'npm:@supabase/supabase-js@2.40.0';
import { z } from 'npm:zod@3.22.4';
import { SMTPClient } from 'npm:emailjs@4.0.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

// Contact form schema validation
const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(3, 'Subject must be at least 3 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

// Email client setup
const smtp = new SMTPClient({
  user: Deno.env.get('SMTP_USER') || 'your-email@gmail.com',
  password: Deno.env.get('SMTP_PASSWORD'),
  host: 'smtp.gmail.com',
  port: 587,
  tls: true,
});

// Rate limiting
const rateLimits = new Map<string, { count: number; timestamp: number }>();
const RATE_LIMIT = 5; // Maximum submissions per hour
const RATE_WINDOW = 3600000; // 1 hour in milliseconds

function checkRateLimit(email: string): boolean {
  const now = Date.now();
  const userLimit = rateLimits.get(email);

  if (!userLimit) {
    rateLimits.set(email, { count: 1, timestamp: now });
    return true;
  }

  if (now - userLimit.timestamp > RATE_WINDOW) {
    rateLimits.set(email, { count: 1, timestamp: now });
    return true;
  }

  if (userLimit.count >= RATE_LIMIT) {
    return false;
  }

  userLimit.count++;
  return true;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, subject, message } = await req.json();

    // Validate form data
    const validatedData = contactFormSchema.parse({
      name,
      email,
      subject,
      message,
    });

    // Check rate limit
    if (!checkRateLimit(validatedData.email)) {
      throw new Error('Rate limit exceeded. Please try again later.');
    }

    // Initialize Supabase client
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Store contact form submission in database
    const { error: dbError } = await supabase
      .from('contact_submissions')
      .insert({
        name: validatedData.name,
        email: validatedData.email,
        subject: validatedData.subject,
        message: validatedData.message,
      });

    if (dbError) throw dbError;

    // Send notification email to admin
    await smtp.send({
      from: Deno.env.get('SMTP_USER') || 'your-email@gmail.com',
      to: 'harishtandale956@gmail.com',
      subject: `New Contact Form Submission: ${validatedData.subject}`,
      text: `
New Contact Form Submission

Name: ${validatedData.name}
Email: ${validatedData.email}
Subject: ${validatedData.subject}

Message:
${validatedData.message}

Submitted on: ${new Date().toLocaleString()}
      `,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${validatedData.name}</p>
        <p><strong>Email:</strong> ${validatedData.email}</p>
        <p><strong>Subject:</strong> ${validatedData.subject}</p>
        <h3>Message:</h3>
        <p>${validatedData.message}</p>
        <p><em>Submitted on: ${new Date().toLocaleString()}</em></p>
      `,
    });

    // Send auto-reply to user
    await smtp.send({
      from: Deno.env.get('SMTP_USER') || 'your-email@gmail.com',
      to: validatedData.email,
      subject: 'Thank you for contacting PhishGuard',
      text: `
Dear ${validatedData.name},

Thank you for contacting PhishGuard. We have received your message and will get back to you shortly.

Your message details:
Subject: ${validatedData.subject}
Message: ${validatedData.message}

Best regards,
The PhishGuard Team
      `,
      html: `
        <h2>Thank you for contacting PhishGuard</h2>
        <p>Dear ${validatedData.name},</p>
        <p>Thank you for contacting PhishGuard. We have received your message and will get back to you shortly.</p>
        <h3>Your message details:</h3>
        <p><strong>Subject:</strong> ${validatedData.subject}</p>
        <p><strong>Message:</strong> ${validatedData.message}</p>
        <p>Best regards,<br>The PhishGuard Team</p>
      `,
    });

    // Create notification for admins
    await supabase
      .from('notifications')
      .insert({
        user_id: (await supabase.auth.admin.listUsers()).data.users.find(
          user => user.email === 'harishtandale956@gmail.com'
        )?.id,
        title: 'New Contact Form Submission',
        message: `New message from ${validatedData.name}: ${validatedData.subject}`,
        type: 'contact_form',
      });

    return new Response(
      JSON.stringify({ message: 'Contact form submitted successfully' }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );

  } catch (error) {
    console.error('Error processing contact form:', error);

    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Failed to process contact form' 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    );
  }
});