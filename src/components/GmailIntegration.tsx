import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  RefreshCw, 
  Lock,
  Unlock
} from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { backendApi } from '../lib/backendApi';

interface EmailData {
  id: string;
  subject: string;
  from: string;
  date: string;
  snippet: string;
}

interface GmailStatusResponse {
  connected: boolean;
  connected_at?: string;
  message: string;
}

const GmailIntegration: React.FC = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const [isConnected, setIsConnected] = useState(false);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [emails, setEmails] = useState<EmailData[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [maxEmails, setMaxEmails] = useState(10);

  useEffect(() => {
    checkConnectionStatus();
  }, [user]);

  const checkConnectionStatus = async () => {
    if (!user) return;

    try {
      const response = await backendApi.getGmailStatus();

      if (response.error) {
        console.error('Error checking Gmail status:', response.error);
        return;
      }

      if (response.data) {
        const statusData = response.data as GmailStatusResponse;
        setIsConnected(statusData.connected);
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
    }
  };

  const handleGmailConnect = async () => {
    if (!user) {
      setError('Please login first');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await backendApi.connectGmail();

      if (response.error) {
        throw new Error(response.error);
      }

      if (response.data?.authorization_url) {
        // Redirect to Google OAuth page
        window.location.href = response.data.authorization_url;
      } else {
        throw new Error('Failed to get authorization URL');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Authorization failed');
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentEmails = async () => {
    if (!user || !isConnected) return;

    setAnalyzing(true);
    setError(null);

    try {
      const response = await backendApi.getRecentEmails(maxEmails);

      if (response.error) {
        throw new Error(response.error);
      }

      if (response.data?.emails) {
        setEmails(response.data.emails);
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to fetch emails');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleDisconnect = async () => {
    if (!user) return;

    try {
      const response = await backendApi.disconnectGmail();

      if (response.error) {
        throw new Error(response.error);
      }

      setIsConnected(false);
      setEmails([]);
      setError(null);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to disconnect');
    }
  };

  const getSafetyIcon = (status: string) => {
    switch (status) {
      case 'SAFE':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'UNSAFE':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'SUSPICIOUS':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      default:
        return <Shield className="h-5 w-5 text-gray-500" />;
    }
  };

  const getSafetyColor = (status: string) => {
    switch (status) {
      case 'SAFE':
        return 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200';
      case 'UNSAFE':
        return 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200';
      case 'SUSPICIOUS':
        return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200';
      default:
        return 'bg-gray-100 dark:bg-gray-900/20 text-gray-800 dark:text-gray-200';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Mail className="h-6 w-6 text-indigo-600 dark:text-indigo-400 mr-2" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Gmail Security Analysis
          </h2>
        </div>
        <div className="flex items-center space-x-2">
          {isAuthorized ? (
            <div className="flex items-center text-green-600 dark:text-green-400">
              <Lock className="h-4 w-4 mr-1" />
              <span className="text-sm">Connected</span>
            </div>
          ) : (
            <div className="flex items-center text-gray-500 dark:text-gray-400">
              <Unlock className="h-4 w-4 mr-1" />
              <span className="text-sm">Not Connected</span>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300 rounded-lg border border-red-200 dark:border-red-800">
          <div className="flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2" />
            {error}
          </div>
        </div>
      )}

      {!isAuthorized ? (
        <div className="text-center py-8">
          <Mail className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Connect Your Gmail Account
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Authorize PhishGuard to analyze your emails for phishing and malicious content using Google Safe Browsing.
          </p>
          <button
            onClick={handleGmailAuth}
            disabled={loading}
            className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
            ) : (
              <Mail className="h-5 w-5 mr-2" />
            )}
            Connect Gmail Account
          </button>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            We only request read-only access to analyze email safety
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Sync Status */}
          {syncStatus && (
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900 dark:text-white">Sync Status</h3>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  syncStatus.sync_status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200' :
                  syncStatus.sync_status === 'syncing' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200' :
                  syncStatus.sync_status === 'error' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200' :
                  'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-200'
                }`}>
                  {syncStatus.sync_status.toUpperCase()}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="text-center">
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {syncStatus.emails_processed}
                  </div>
                  <div className="text-gray-600 dark:text-gray-400">Emails Processed</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-red-600 dark:text-red-400">
                    {syncStatus.threats_detected}
                  </div>
                  <div className="text-gray-600 dark:text-gray-400">Threats Detected</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {syncStatus.last_sync_at ? new Date(syncStatus.last_sync_at).toLocaleDateString() : 'Never'}
                  </div>
                  <div className="text-gray-600 dark:text-gray-400">Last Sync</div>
                </div>
              </div>
            </div>
          )}

          {/* Analysis Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Emails to Analyze
                </label>
                <select
                  value={maxEmails}
                  onChange={(e) => setMaxEmails(Number(e.target.value))}
                  className="px-3 py-2 border dark:border-gray-600 dark:bg-gray-700 rounded-lg text-sm"
                >
                  <option value={5}>5 emails</option>
                  <option value={10}>10 emails</option>
                  <option value={20}>20 emails</option>
                  <option value={50}>50 emails</option>
                </select>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={analyzeEmails}
                disabled={analyzing}
                className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {analyzing ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                ) : (
                  <Shield className="h-4 w-4 mr-2" />
                )}
                {analyzing ? 'Analyzing...' : 'Analyze Emails'}
              </button>
              <button
                onClick={revokeAccess}
                className="px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
              >
                Disconnect
              </button>
            </div>
          </div>

          {/* Analysis Results */}
          {analysisResults.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Email Analysis Results
              </h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {analysisResults.map((result, index) => (
                  <motion.div
                    key={result.messageId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border dark:border-gray-700 rounded-lg p-4"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          {getSafetyIcon(result.safetyStatus)}
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getSafetyColor(result.safetyStatus)}`}>
                            {result.safetyStatus}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            Risk Score: {result.riskScore}/100
                          </span>
                        </div>
                        <h4 className="font-medium text-gray-900 dark:text-white truncate">
                          {result.subject || 'No Subject'}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                          From: {result.sender}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                          {result.snippet}
                        </p>
                      </div>
                    </div>

                    {result.phishingIndicators.length > 0 && (
                      <div className="mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                        <h5 className="text-sm font-medium text-yellow-800 dark:text-yellow-200 mb-2">
                          ⚠️ Security Concerns Found:
                        </h5>
                        <ul className="text-xs text-yellow-700 dark:text-yellow-300 space-y-1">
                          {result.phishingIndicators.slice(0, 3).map((indicator, i) => (
                            <li key={i} className="flex items-start">
                              <div className="w-1 h-1 bg-yellow-500 rounded-full mt-2 mr-2 flex-shrink-0" />
                              {indicator}
                            </li>
                          ))}
                          {result.phishingIndicators.length > 3 && (
                            <li className="text-yellow-600 dark:text-yellow-400">
                              +{result.phishingIndicators.length - 3} more indicators
                            </li>
                          )}
                        </ul>
                      </div>
                    )}

                    {result.suspiciousUrls.length > 0 && (
                      <div className="mt-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <h5 className="text-sm font-medium text-red-800 dark:text-red-200 mb-2">
                          🚨 Suspicious URLs Detected:
                        </h5>
                        <ul className="text-xs text-red-700 dark:text-red-300 space-y-1">
                          {result.suspiciousUrls.slice(0, 2).map((url, i) => (
                            <li key={i} className="font-mono break-all">
                              {url}
                            </li>
                          ))}
                          {result.suspiciousUrls.length > 2 && (
                            <li className="text-red-600 dark:text-red-400">
                              +{result.suspiciousUrls.length - 2} more URLs
                            </li>
                          )}
                        </ul>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Summary Statistics */}
          {analysisResults.length > 0 && (
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Analysis Summary</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {analysisResults.filter(r => r.safetyStatus === 'SAFE').length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Safe Emails</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                    {analysisResults.filter(r => r.safetyStatus === 'SUSPICIOUS').length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Suspicious</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                    {analysisResults.filter(r => r.safetyStatus === 'UNSAFE').length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Unsafe Emails</div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GmailIntegration;