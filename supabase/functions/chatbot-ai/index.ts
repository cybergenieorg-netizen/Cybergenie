import { z } from 'npm:zod@3.22.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

const messageSchema = z.object({
  message: z.string().min(1),
  context: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string()
  })).optional(),
});

interface AIResponse {
  response: string;
  type: 'normal' | 'warning' | 'success' | 'info';
  category: string;
  suggestions: string[];
  resources: {
    title: string;
    url: string;
    type: string;
    icon?: string;
  }[];
  confidence: number;
}

const securityResponses = {
  phishing: {
    keywords: ['phishing', 'scam', 'fake', 'email', 'suspicious', 'fraud'],
    responses: [
      "Phishing is a serious threat where attackers try to steal your personal information by pretending to be legitimate organizations. Here are key signs to watch for:\n\n• Urgent or threatening language\n• Requests for personal information\n• Suspicious sender addresses\n• Generic greetings like 'Dear Customer'\n• Links that don't match the claimed destination\n\nAlways verify suspicious emails by contacting the organization directly through official channels.",
      "To protect yourself from phishing attacks:\n\n1. Never click suspicious links in emails\n2. Verify sender identity independently\n3. Check URLs carefully before entering information\n4. Use two-factor authentication when available\n5. Keep your software updated\n6. Report suspicious emails to your IT department or email provider\n\nRemember: legitimate companies will never ask for passwords or sensitive information via email."
    ],
    category: 'threat',
    type: 'warning',
    suggestions: [
      'How to spot phishing emails',
      'Latest phishing techniques',
      'Report phishing attempt'
    ],
    resources: [
      {
        title: 'Phishing Prevention Guide',
        url: '/prevention',
        type: 'guide',
        icon: 'shield'
      },
      {
        title: 'Email Security Tips',
        url: '/learn/email-security',
        type: 'article',
        icon: 'mail'
      }
    ]
  },
  password: {
    keywords: ['password', 'secure', 'protection', 'authentication', 'login'],
    responses: [
      "Strong passwords are your first line of defense against cyber attacks. Here's how to create and manage them:\n\n• Use at least 12 characters\n• Include uppercase, lowercase, numbers, and symbols\n• Avoid personal information\n• Use unique passwords for each account\n• Consider using a password manager\n• Enable two-factor authentication\n\nA good password manager can generate and store complex passwords for all your accounts.",
      "Password security best practices:\n\n1. Never reuse passwords across multiple accounts\n2. Change default passwords immediately\n3. Use passphrases for memorable yet secure passwords\n4. Regularly update passwords for sensitive accounts\n5. Don't share passwords or write them down\n6. Use biometric authentication when available\n\nRemember: the inconvenience of strong passwords is far less than the cost of a security breach."
    ],
    category: 'security',
    type: 'info',
    suggestions: [
      'Password best practices',
      'Two-factor authentication',
      'Password managers'
    ],
    resources: [
      {
        title: 'Security Checklist',
        url: '/prevention',
        type: 'guide',
        icon: 'check-square'
      },
      {
        title: 'Password Manager Guide',
        url: '/learn/password-security',
        type: 'article',
        icon: 'key'
      }
    ]
  },
  scan: {
    keywords: ['scan', 'check', 'analyze', 'url', 'website', 'link'],
    responses: [
      "URL scanning is an essential security practice to identify potentially malicious websites before visiting them. Our scanner checks for:\n\n• Malware presence\n• Phishing indicators\n• Suspicious redirects\n• SSL certificate validity\n• Domain reputation\n• Known threat databases\n\nAlways scan suspicious links before clicking, especially from unknown sources.",
      "When scanning URLs, look for these red flags in the results:\n\n• High-risk malware detections\n• Phishing classification\n• Suspicious domain age or registration\n• Missing or invalid SSL certificates\n• Multiple redirects to unknown domains\n• Poor reputation scores\n\nIf a scan shows any concerning results, avoid visiting the site and report it if necessary."
    ],
    category: 'scan',
    type: 'normal',
    suggestions: [
      'How to scan URLs',
      'Understanding scan results',
      'Bulk URL scanning'
    ],
    resources: [
      {
        title: 'URL Scanner',
        url: '/dashboard',
        type: 'tool',
        icon: 'search'
      },
      {
        title: 'Scan History',
        url: '/history',
        type: 'tool',
        icon: 'clock'
      }
    ]
  },
  malware: {
    keywords: ['malware', 'virus', 'trojan', 'ransomware', 'spyware'],
    responses: [
      "Malware (malicious software) comes in many forms and can cause serious damage to your devices and data. Common types include:\n\n• Viruses - replicate and spread to other files\n• Trojans - disguise themselves as legitimate software\n• Ransomware - encrypts your files for ransom\n• Spyware - secretly monitors your activities\n• Adware - displays unwanted advertisements\n\nProtection involves using antivirus software, keeping systems updated, and being cautious with downloads.",
      "To protect against malware:\n\n1. Install reputable antivirus software\n2. Keep your operating system updated\n3. Only download software from trusted sources\n4. Be cautious with email attachments\n5. Use a firewall\n6. Regular system scans\n7. Backup your important data\n\nIf you suspect malware infection, disconnect from the internet and run a full system scan immediately."
    ],
    category: 'threat',
    type: 'warning',
    suggestions: [
      'Types of malware',
      'Malware removal tools',
      'Prevention strategies'
    ],
    resources: [
      {
        title: 'Malware Protection Guide',
        url: '/prevention/malware',
        type: 'guide',
        icon: 'shield'
      },
      {
        title: 'System Security Tools',
        url: '/prevention/tools',
        type: 'tool',
        icon: 'tool'
      }
    ]
  },
  security: {
    keywords: ['security', 'cybersecurity', 'protection', 'safety', 'privacy'],
    responses: [
      "Cybersecurity is about protecting your digital life from various threats. Key areas to focus on:\n\n• Identity Protection - secure your personal information\n• Device Security - keep your devices updated and protected\n• Network Safety - use secure connections and VPNs\n• Data Privacy - control what information you share\n• Financial Security - protect your banking and payment info\n\nA layered approach to security provides the best protection.",
      "Essential cybersecurity practices:\n\n1. Use strong, unique passwords\n2. Enable two-factor authentication\n3. Keep software updated\n4. Be cautious with public Wi-Fi\n5. Regular data backups\n6. Monitor your accounts for suspicious activity\n7. Educate yourself about current threats\n\nStaying informed and proactive is key to maintaining good cybersecurity hygiene."
    ],
    category: 'security',
    type: 'info',
    suggestions: [
      'Security fundamentals',
      'Privacy protection',
      'Threat awareness'
    ],
    resources: [
      {
        title: 'Security Basics Guide',
        url: '/learn/basics',
        type: 'guide',
        icon: 'book'
      },
      {
        title: 'Security Assessment',
        url: '/prevention',
        type: 'tool',
        icon: 'shield'
      }
    ]
  }
};

const defaultResponse = {
  response: "I'm here to help you with cybersecurity questions and concerns. I can provide information about:\n\n• Phishing and scam prevention\n• Password security and authentication\n• URL and website safety\n• Malware protection\n• General cybersecurity best practices\n\nWhat specific security topic would you like to learn about?",
  category: 'guide',
  type: 'normal' as const,
  suggestions: [
    'How to identify phishing emails',
    'Password security tips',
    'How to scan suspicious URLs'
  ],
  resources: [
    {
      title: 'Security Basics Guide',
      url: '/learn/basics',
      type: 'guide',
      icon: 'book'
    },
    {
      title: 'Quick Security Check',
      url: '/prevention',
      type: 'tool',
      icon: 'shield'
    }
  ],
  confidence: 0.8
};

function findBestMatch(message: string): AIResponse {
  const lowerMessage = message.toLowerCase();
  
  // Find the best matching topic
  for (const [topic, data] of Object.entries(securityResponses)) {
    const matchCount = data.keywords.filter(keyword => 
      lowerMessage.includes(keyword)
    ).length;
    
    if (matchCount > 0) {
      // Select a random response from available responses
      const randomResponse = data.responses[Math.floor(Math.random() * data.responses.length)];
      
      return {
        response: randomResponse,
        type: data.type,
        category: data.category,
        suggestions: data.suggestions,
        resources: data.resources,
        confidence: Math.min(0.95, 0.6 + (matchCount * 0.1))
      };
    }
  }
  
  return defaultResponse;
}

async function generateAIResponse(message: string, context: any[] = []): Promise<AIResponse> {
  try {
    // Use rule-based matching for now
    const response = findBestMatch(message);
    
    // Add some context awareness for follow-up questions
    if (context.length > 0) {
      const lastAssistantMessage = context
        .filter(msg => msg.role === 'assistant')
        .pop();
      
      if (lastAssistantMessage) {
        // If this seems like a follow-up question, provide more specific guidance
        if (message.length < 20 && (
          message.toLowerCase().includes('how') ||
          message.toLowerCase().includes('what') ||
          message.toLowerCase().includes('why') ||
          message.toLowerCase().includes('more')
        )) {
          response.response = `Based on our previous discussion, here's additional information:\n\n${response.response}\n\nWould you like me to elaborate on any specific aspect?`;
        }
      }
    }
    
    return response;
  } catch (error) {
    console.error('Error generating AI response:', error);
    throw new Error('Failed to generate response');
  }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { message, context } = messageSchema.parse(body);

    const response = await generateAIResponse(message, context);

    return new Response(
      JSON.stringify(response),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  } catch (error) {
    console.error('Chatbot AI Error:', error);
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