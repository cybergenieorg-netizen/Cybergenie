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
          {isConnected ? (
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

      {!isConnected ? (
        <div className="text-center py-8">
          <Mail className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Connect Your Gmail Account
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Authorize PhishGuard to analyze your emails for phishing and malicious content using Google Safe Browsing.
          </p>
          <button
            onClick={handleGmailConnect}
            disabled={loading}
            data-testid="connect-gmail-button"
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
          {/* Analysis Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Emails to Fetch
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
                onClick={fetchRecentEmails}
                disabled={analyzing}
                data-testid="fetch-emails-button"
                className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {analyzing ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                ) : (
                  <RefreshCw className="h-4 w-4 mr-2" />
                )}
                {analyzing ? 'Fetching...' : 'Fetch Emails'}
              </button>
              <button
                onClick={handleDisconnect}
                className="px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
              >
                Disconnect
              </button>
            </div>
          </div>

          {/* Email List */}
          {emails.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Recent Emails ({emails.length})
              </h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {emails.map((email, index) => (
                  <motion.div
                    key={email.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                          {email.subject || 'No Subject'}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          From: {email.from}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                          {email.date}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                      {email.snippet}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {emails.length === 0 && !analyzing && (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <Mail className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>Click "Fetch Emails" to retrieve your recent emails</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GmailIntegration;