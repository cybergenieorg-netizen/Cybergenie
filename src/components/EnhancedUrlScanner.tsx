import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, AlertTriangle, CheckCircle, Shield, Globe, Clock, ExternalLink, Zap, Eye, Lock, Activity, TrendingUp } from 'lucide-react';
import { useGoogleSafeBrowsing, SafeBrowsingResult } from '../hooks/useGoogleSafeBrowsing';
import Loading3D from './Loading3D';

const EnhancedUrlScanner: React.FC = () => {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<SafeBrowsingResult | null>(null);
  const [scanHistory, setScanHistory] = useState<SafeBrowsingResult[]>([]);
  const [bulkUrls, setBulkUrls] = useState('');
  const [bulkResults, setBulkResults] = useState<any>(null);
  const [showBulkScanner, setShowBulkScanner] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const { checkUrl, getBulkAnalysis, loading, error } = useGoogleSafeBrowsing();

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setScanProgress(0);
    const normalizedUrl = url.startsWith('http') ? url : `https://${url}`;
    
    // Simulate progress for better UX
    const progressInterval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 15;
      });
    }, 200);

    const scanResult = await checkUrl(normalizedUrl);
    
    clearInterval(progressInterval);
    setScanProgress(100);
    
    setTimeout(() => setScanProgress(0), 1000);
    
    if (scanResult) {
      setResult(scanResult);
      setScanHistory(prev => [scanResult, ...prev.slice(0, 4)]); // Keep last 5 scans
    }
  };

  const handleBulkScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulkUrls.trim()) return;

    const urls = bulkUrls.split('\n').map(url => url.trim()).filter(url => url);
    if (urls.length === 0) return;

    setBulkResults(null);
    const results = await getBulkAnalysis(urls, { maxConcurrent: 3 });
    setBulkResults(results);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'critical':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20 border-red-500';
      case 'high':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20 border-red-400';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 border-yellow-400';
      case 'low':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 border-blue-400';
      default:
        return 'text-green-600 bg-green-100 dark:bg-green-900/20 border-green-400';
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'critical':
      case 'high':
        return <AlertTriangle className="h-5 w-5" />;
      case 'medium':
        return <Shield className="h-5 w-5" />;
      default:
        return <CheckCircle className="h-5 w-5" />;
    }
  };

  const getRiskDescription = (risk: string) => {
    switch (risk) {
      case 'critical':
        return 'CRITICAL THREAT - Do not visit this site';
      case 'high':
        return 'HIGH RISK - Avoid visiting this site';
      case 'medium':
        return 'MEDIUM RISK - Exercise caution';
      case 'low':
        return 'LOW RISK - Minor concerns detected';
      default:
        return 'SAFE - No threats detected';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="flex items-center mb-6">
        <Globe className="h-6 w-6 text-indigo-600 dark:text-indigo-400 mr-2" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Google Safe Browsing Scanner
        </h2>
        <div className="ml-2 px-2 py-1 bg-indigo-100 dark:bg-indigo-900/20 text-indigo-800 dark:text-indigo-200 text-xs rounded-full flex items-center">
          <Shield className="h-3 w-3 mr-1" />
          Google Protected
        </div>
      </div>

      {/* Single URL Scanner */}
      <form onSubmit={handleScan} className="mb-8">
        <div className="flex gap-4">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter URL to scan (e.g., example.com or https://example.com)"
            className="flex-1 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center px-6 py-2 border border-transparent rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
            ) : (
              <>
                <Search className="h-5 w-5 mr-2" />
                Scan with Google
              </>
            )}
          </button>
        </div>
      </form>

      {/* Bulk Scanner Toggle */}
      <div className="mb-6">
        <button
          onClick={() => setShowBulkScanner(!showBulkScanner)}
          className="flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 text-sm font-medium"
        >
          <Activity className="h-4 w-4 mr-2" />
          {showBulkScanner ? 'Hide' : 'Show'} Bulk URL Scanner
        </button>
      </div>

      {/* Bulk Scanner */}
      {showBulkScanner && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mb-8 p-4 border dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Bulk URL Analysis
          </h3>
          <form onSubmit={handleBulkScan}>
            <textarea
              value={bulkUrls}
              onChange={(e) => setBulkUrls(e.target.value)}
              placeholder="Enter multiple URLs (one per line)&#10;example.com&#10;https://suspicious-site.com&#10;another-url.net"
              className="w-full h-32 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 mb-4"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
              ) : (
                <Zap className="h-4 w-4 mr-2" />
              )}
              Bulk Scan with Google
            </button>
          </form>

          {bulkResults && (
            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-4 gap-4 text-center">
                <div className="bg-white dark:bg-gray-800 p-3 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {bulkResults.summary.total}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total</div>
                </div>
                <div className="bg-green-100 dark:bg-green-900/20 p-3 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {bulkResults.summary.safe}
                  </div>
                  <div className="text-sm text-green-700 dark:text-green-300">Safe</div>
                </div>
                <div className="bg-red-100 dark:bg-red-900/20 p-3 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {bulkResults.summary.unsafe}
                  </div>
                  <div className="text-sm text-red-700 dark:text-red-300">Unsafe</div>
                </div>
                <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                  <div className="text-2xl font-bold text-gray-600">
                    {bulkResults.summary.errors}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Errors</div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Loading Animation */}
      {loading && scanProgress > 0 && (
        <div className="mb-6 flex justify-center">
          <Loading3D 
            message="Google Safe Browsing Analysis" 
            type="google" 
            progress={scanProgress}
            size="medium"
          />
        </div>
      )}

      {error && (
        <div className="mb-4 p-4 text-red-700 bg-red-100 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
          <div className="flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2" />
            {error}
          </div>
        </div>
      )}

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Main Result */}
          <div className={`p-6 rounded-lg border-l-4 ${getRiskColor(result.risk)}`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                {getRiskIcon(result.risk)}
                <h3 className="text-lg font-semibold ml-2">
                  {getRiskDescription(result.risk)}
                </h3>
              </div>
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(result.risk)}`}>
                <span className="capitalize">{result.risk} Risk</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Scanned URL:</span>
                <div className="mt-1 p-2 bg-gray-100 dark:bg-gray-700 rounded font-mono text-xs break-all">
                  {result.url}
                </div>
              </div>
              <div>
                <span className="font-medium">Google Safe Browsing Analysis:</span>
                <div className="mt-1 space-y-1">
                  <div className="flex items-center text-xs">
                    <Clock className="h-3 w-3 mr-1" />
                    Response: {result.details.responseTime}ms
                  </div>
                  <div className="flex items-center text-xs">
                    <Shield className="h-3 w-3 mr-1" />
                    Google API: {result.details.googleSafeBrowsing ? '✅ Active' : '⚠️ Fallback'}
                  </div>
                  <div className="flex items-center text-xs">
                    <Activity className="h-3 w-3 mr-1" />
                    Quota Used: {result.details.apiQuotaUsed} calls
                  </div>
                  <div className="flex items-center text-xs">
                    <Lock className="h-3 w-3 mr-1" />
                    Protocol: {new URL(result.url).protocol.toUpperCase()}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Google Safe Browsing Status */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center">
                <Globe className="h-5 w-5 text-blue-600 mr-2" />
                <span className="font-medium text-blue-800 dark:text-blue-200">Google Safe Browsing Analysis</span>
              </div>
              <div className={`px-2 py-1 rounded text-xs font-medium ${
                result.details.googleSafeBrowsing 
                  ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200'
                  : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200'
              }`}>
                {result.details.googleSafeBrowsing ? 'Google API Active' : 'Heuristic Analysis'}
              </div>
            </div>
            <p className="text-sm text-blue-700 dark:text-blue-300">
              {result.details.googleSafeBrowsing 
                ? `✅ Checked against Google's real-time threat database with API key: AIzaSyDmugZzoRO994M-vh4_O6BQP91bRLufdAc`
                : '⚠️ Analyzed using advanced heuristic patterns and security indicators (Google API unavailable)'
              }
            </p>
            <div className="mt-2 text-xs text-blue-600 dark:text-blue-400">
              Cache Duration: {result.details.cacheDuration} seconds • Last Checked: {new Date(result.details.lastChecked).toLocaleTimeString()}
            </div>
          </div>

          {/* Google Threat Information */}
          {result.threatTypes.length > 0 && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2 flex items-center">
                <AlertTriangle className="h-4 w-4 mr-2" />
                🚨 Google Safe Browsing Threats Detected
              </h4>
              <div className="space-y-2">
                {result.threatTypes.map((threat, index) => (
                  <div key={index} className="flex items-center text-sm text-red-700 dark:text-red-300">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-2" />
                    <span className="font-medium">
                      {threat.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase())}
                    </span>
                  </div>
                ))}
              </div>
              {result.platformTypes.length > 0 && (
                <div className="mt-3">
                  <span className="text-sm font-medium text-red-800 dark:text-red-200">Affected Platforms:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {result.platformTypes.map((platform, index) => (
                      <span key={index} className="px-2 py-1 bg-red-200 dark:bg-red-800 text-red-800 dark:text-red-200 text-xs rounded">
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Security Indicators */}
          {result.indicators.length > 0 && (
            <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                <Eye className="h-4 w-4 mr-2" />
                Security Analysis ({result.indicators.length} indicators)
              </h4>
              <div className="space-y-2">
                {result.indicators.map((indicator, index) => (
                  <div key={index} className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                    {indicator}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommendations */}
          {result.recommendations.length > 0 && (
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-3 flex items-center">
                <Zap className="h-4 w-4 mr-2" />
                Google Safe Browsing Recommendations
              </h4>
              <div className="space-y-2">
                {result.recommendations.map((recommendation, index) => (
                  <div key={index} className="flex items-start text-sm text-blue-700 dark:text-blue-300">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                    {recommendation}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-between items-center pt-4 border-t dark:border-gray-700">
            <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
              <Globe className="h-4 w-4 mr-1" />
              Powered by Google Safe Browsing API
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setResult(null)}
                className="px-3 py-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
              >
                Clear Results
              </button>
              {result.isSafe && (
                <button
                  onClick={() => window.open(result.url, '_blank')}
                  className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700"
                >
                  <ExternalLink className="h-4 w-4 mr-1" />
                  Visit Site
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Scan History */}
      {scanHistory.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 bg-gray-50 dark:bg-gray-700 rounded-lg p-4"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <TrendingUp className="h-5 w-5 mr-2" />
            Recent Google Safe Browsing Scans
          </h3>
          <div className="space-y-2">
            {scanHistory.map((scan, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                <div className="flex items-center space-x-3">
                  {getRiskIcon(scan.risk)}
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-xs">
                      {scan.url}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {new Date(scan.details.lastChecked).toLocaleTimeString()}
                      {scan.details.googleSafeBrowsing && (
                        <>
                          <Globe className="h-3 w-3 ml-2 mr-1" />
                          Google API
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${getRiskColor(scan.risk)}`}>
                  {scan.risk}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Google Safe Browsing Info */}
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg text-white">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-semibold mb-1">Google Safe Browsing Protection</h4>
            <p className="text-sm text-blue-100">
              Real-time protection against malware, phishing, and unwanted software
            </p>
          </div>
          <Shield className="h-8 w-8 opacity-80" />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center">
            <CheckCircle className="h-4 w-4 mr-2" />
            <span>Billions of URLs checked daily</span>
          </div>
          <div className="flex items-center">
            <Activity className="h-4 w-4 mr-2" />
            <span>Real-time threat intelligence</span>
          </div>
          <div className="flex items-center">
            <Globe className="h-4 w-4 mr-2" />
            <span>Cross-platform protection</span>
          </div>
          <div className="flex items-center">
            <Zap className="h-4 w-4 mr-2" />
            <span>Instant threat detection</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedUrlScanner;