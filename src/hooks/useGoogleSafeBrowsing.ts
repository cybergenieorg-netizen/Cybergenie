import { useState, useCallback } from 'react';

export interface SafeBrowsingResult {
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

export const useGoogleSafeBrowsing = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkUrl = useCallback(async (url: string): Promise<SafeBrowsingResult | null> => {
    if (!url) {
      setError('URL is required');
      return null;
    }

    setLoading(true);
    setError(null);

    try {
      console.log('🔍 Checking URL with Google Safe Browsing:', url);

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/google-safe-browsing`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ url }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();
      console.log('✅ Google Safe Browsing result:', result);
      
      return result;

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Network error occurred while checking URL safety';
      setError(errorMessage);
      console.error('❌ Google Safe Browsing error:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const checkMultipleUrls = useCallback(async (urls: string[]): Promise<SafeBrowsingResult[]> => {
    const results = await Promise.allSettled(
      urls.map(url => checkUrl(url))
    );

    return results
      .filter((result): result is PromiseFulfilledResult<SafeBrowsingResult> => 
        result.status === 'fulfilled' && result.value !== null
      )
      .map(result => result.value);
  }, [checkUrl]);

  const scanUrlFromText = useCallback(async (text: string): Promise<SafeBrowsingResult[]> => {
    // Extract URLs from text using regex
    const urlRegex = /(https?:\/\/[^\s]+|[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(?:\/[^\s]*)?)/g;
    const urls = text.match(urlRegex) || [];
    
    if (urls.length === 0) {
      setError('No valid URLs found in the provided text');
      return [];
    }

    // Normalize URLs (add https:// if missing)
    const normalizedUrls = urls.map(url => 
      url.startsWith('http') ? url : `https://${url}`
    );

    console.log('🔍 Scanning URLs from text:', normalizedUrls);
    return checkMultipleUrls(normalizedUrls);
  }, [checkMultipleUrls]);

  const validateApiKey = useCallback(async (): Promise<boolean> => {
    try {
      // Test the API with a known safe URL
      const testResult = await checkUrl('https://google.com');
      return testResult !== null && testResult.details.googleSafeBrowsing;
    } catch {
      return false;
    }
  }, [checkUrl]);

  const getBulkAnalysis = useCallback(async (urls: string[], options?: {
    includeDetails?: boolean;
    maxConcurrent?: number;
  }): Promise<{
    results: SafeBrowsingResult[];
    summary: {
      total: number;
      safe: number;
      unsafe: number;
      errors: number;
    };
  }> => {
    const maxConcurrent = options?.maxConcurrent || 5;
    const results: SafeBrowsingResult[] = [];
    const errors: string[] = [];

    // Process URLs in batches to avoid overwhelming the API
    for (let i = 0; i < urls.length; i += maxConcurrent) {
      const batch = urls.slice(i, i + maxConcurrent);
      const batchResults = await Promise.allSettled(
        batch.map(url => checkUrl(url))
      );

      batchResults.forEach((result, index) => {
        if (result.status === 'fulfilled' && result.value) {
          results.push(result.value);
        } else {
          errors.push(batch[index]);
        }
      });

      // Small delay between batches to respect rate limits
      if (i + maxConcurrent < urls.length) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }

    const summary = {
      total: urls.length,
      safe: results.filter(r => r.isSafe).length,
      unsafe: results.filter(r => !r.isSafe).length,
      errors: errors.length
    };

    return { results, summary };
  }, [checkUrl]);

  return {
    checkUrl,
    checkMultipleUrls,
    scanUrlFromText,
    validateApiKey,
    getBulkAnalysis,
    loading,
    error,
  };
};