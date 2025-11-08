import { supabase } from './supabase';

// API configuration
const API_BASE_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1`;

interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  status: number;
}

// API client class for centralized API management
export class ApiClient {
  private baseUrl: string;
  private defaultHeaders: Record<string, string>;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
    };
  }

  private async request<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${this.baseUrl}/${endpoint}`;
      const config: RequestInit = {
        ...options,
        headers: {
          ...this.defaultHeaders,
          ...options.headers,
        },
      };

      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        return {
          error: data.error || `HTTP ${response.status}: ${response.statusText}`,
          status: response.status,
        };
      }

      return {
        data,
        status: response.status,
      };
    } catch (error) {
      return {
        error: error instanceof Error ? error.message : 'Network error occurred',
        status: 0,
      };
    }
  }

  // Google Safe Browsing API
  async checkUrlSafety(url: string): Promise<ApiResponse> {
    return this.request('google-safe-browsing', {
      method: 'POST',
      body: JSON.stringify({ url }),
    });
  }

  // URL Analysis API
  async analyzeUrl(url: string, apiKey?: string): Promise<ApiResponse> {
    const body: any = { url };
    if (apiKey) body.apiKey = apiKey;

    return this.request('analyze-url', {
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  // Real-time Analysis API
  async performRealtimeAnalysis(url: string, options?: any): Promise<ApiResponse> {
    return this.request('realtime-analysis', {
      method: 'POST',
      body: JSON.stringify({ url, options }),
    });
  }

  // Chatbot AI API
  async getChatbotResponse(message: string, context?: any[], preferences?: any): Promise<ApiResponse> {
    return this.request('chatbot-ai', {
      method: 'POST',
      body: JSON.stringify({ message, context, preferences }),
    });
  }

  // User Analytics API
  async getUserAnalytics(timeframe: string = '24h'): Promise<ApiResponse> {
    return this.request(`user-analytics?timeframe=${timeframe}`, {
      method: 'GET',
    });
  }

  // Contact Form API
  async submitContactForm(formData: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): Promise<ApiResponse> {
    return this.request('contact-form', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
  }

  // Backend API endpoints
  async getHealthStatus(): Promise<ApiResponse> {
    return this.request('backend-api/health', {
      method: 'GET',
    });
  }

  async generateApiKey(name: string, rateLimit: number = 1000): Promise<ApiResponse> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return { error: 'User not authenticated', status: 401 };
    }

    return this.request('backend-api/api-keys', {
      method: 'POST',
      headers: {
        ...this.defaultHeaders,
        'X-API-Key': user.id, // Temporary auth
      },
      body: JSON.stringify({ name, rateLimit }),
    });
  }

  async getUserApiKeys(): Promise<ApiResponse> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return { error: 'User not authenticated', status: 401 };
    }

    return this.request('backend-api/api-keys', {
      method: 'GET',
      headers: {
        ...this.defaultHeaders,
        'X-API-Key': user.id, // Temporary auth
      },
    });
  }

  async getThreatIntelligence(type?: string, limit: number = 20): Promise<ApiResponse> {
    const params = new URLSearchParams();
    if (type) params.append('type', type);
    params.append('limit', limit.toString());

    return this.request(`backend-api/threat-intelligence?${params.toString()}`, {
      method: 'GET',
    });
  }

  async reportSecurityIncident(incident: {
    incidentType: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    title: string;
    description: string;
    metadata?: any;
  }): Promise<ApiResponse> {
    return this.request('backend-api/security-incidents', {
      method: 'POST',
      body: JSON.stringify(incident),
    });
  }

  async logSystemEvent(logData: {
    level: 'debug' | 'info' | 'warn' | 'error' | 'critical';
    service: string;
    message: string;
    metadata?: any;
  }): Promise<ApiResponse> {
    return this.request('backend-api/logs', {
      method: 'POST',
      body: JSON.stringify(logData),
    });
  }

  // Email notifications
  async sendEmailNotification(notification: {
    type: string;
    recipient: string;
    data: any;
  }): Promise<ApiResponse> {
    return this.request('email-notifications', {
      method: 'POST',
      body: JSON.stringify(notification),
    });
  }

  // Real-time engagement
  async trackEngagementEvent(event: {
    event_type: string;
    user_id?: string;
    session_id: string;
    data?: any;
  }): Promise<ApiResponse> {
    return this.request('realtime-engagement', {
      method: 'POST',
      body: JSON.stringify(event),
    });
  }

  async getEngagementAnalytics(timeframe: string = '24h', metrics?: string[]): Promise<ApiResponse> {
    const params = new URLSearchParams();
    params.append('timeframe', timeframe);
    if (metrics) params.append('metrics', metrics.join(','));

    return this.request(`realtime-engagement?${params.toString()}`, {
      method: 'GET',
    });
  }
}

// Create singleton instance
export const apiClient = new ApiClient();

// Convenience functions for common operations
export const api = {
  // Security scanning
  scanUrl: (url: string) => apiClient.checkUrlSafety(url),
  analyzeUrl: (url: string, apiKey?: string) => apiClient.analyzeUrl(url, apiKey),
  
  // AI chatbot
  chatWithAI: (message: string, context?: any[]) => apiClient.getChatbotResponse(message, context),
  
  // Analytics
  getAnalytics: (timeframe?: string) => apiClient.getUserAnalytics(timeframe),
  getEngagementData: (timeframe?: string) => apiClient.getEngagementAnalytics(timeframe),
  
  // System management
  getSystemHealth: () => apiClient.getHealthStatus(),
  reportIncident: (incident: any) => apiClient.reportSecurityIncident(incident),
  
  // User management
  generateApiKey: (name: string, rateLimit?: number) => apiClient.generateApiKey(name, rateLimit),
  getApiKeys: () => apiClient.getUserApiKeys(),
  
  // Threat intelligence
  getThreats: (type?: string, limit?: number) => apiClient.getThreatIntelligence(type, limit),
  
  // Contact and notifications
  submitContact: (formData: any) => apiClient.submitContactForm(formData),
  sendNotification: (notification: any) => apiClient.sendEmailNotification(notification),
  
  // Real-time tracking
  trackEvent: (event: any) => apiClient.trackEngagementEvent(event),
  
  // Logging
  log: (logData: any) => apiClient.logSystemEvent(logData),
};

export default api;