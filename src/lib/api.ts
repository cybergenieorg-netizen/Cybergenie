// Legacy API client - replaced by backendApi
// This file is kept for backward compatibility but redirects to backendApi

import { backendApi } from './backendApi';

interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  status: number;
}

// API client class for backward compatibility
export class ApiClient {
  // All methods now redirect to backendApi
  
  async checkUrlSafety(url: string): Promise<ApiResponse> {
    return backendApi.scanUrl(url);
  }

  async analyzeUrl(url: string, apiKey?: string): Promise<ApiResponse> {
    return backendApi.scanUrl(url);
  }

  async performRealtimeAnalysis(url: string, options?: any): Promise<ApiResponse> {
    return backendApi.scanUrl(url);
  }

  async getUserAnalytics(timeframe: string = '24h'): Promise<ApiResponse> {
    return backendApi.getRealtimeAnalytics(timeframe);
  }

  async getHealthStatus(): Promise<ApiResponse> {
    return backendApi.healthCheck();
  }

  async getThreatIntelligence(type?: string, limit: number = 20): Promise<ApiResponse> {
    return backendApi.getLiveThreats(limit, type);
  }
}

// Create singleton instance
export const apiClient = new ApiClient();

// Convenience functions for common operations - redirect to backendApi
export const api = {
  // Security scanning
  scanUrl: (url: string) => backendApi.scanUrl(url),
  analyzeUrl: (url: string, apiKey?: string) => backendApi.scanUrl(url),
  
  // Analytics
  getAnalytics: (timeframe?: string) => backendApi.getRealtimeAnalytics(timeframe),
  
  // System management
  getSystemHealth: () => backendApi.healthCheck(),
  
  // Threat intelligence
  getThreats: (type?: string, limit?: number) => backendApi.getLiveThreats(limit, type),
};

export default api;