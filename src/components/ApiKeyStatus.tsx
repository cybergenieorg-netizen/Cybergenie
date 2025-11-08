import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, CheckCircle, XCircle, AlertTriangle, Key, RefreshCw, Eye, EyeOff } from 'lucide-react';
import { useGoogleSafeBrowsing } from '../hooks/useGoogleSafeBrowsing';

const ApiKeyStatus: React.FC = () => {
  const [apiStatus, setApiStatus] = useState<'checking' | 'valid' | 'invalid' | 'error'>('checking');
  const [showDetails, setShowDetails] = useState(false);
  const [lastChecked, setLastChecked] = useState<Date | null>(null);
  const { validateApiKey, checkUrl } = useGoogleSafeBrowsing();

  const checkApiStatus = async () => {
    setApiStatus('checking');
    try {
      // Test with a known safe URL
      const testResult = await checkUrl('https://google.com');
      if (testResult && testResult.details.googleSafeBrowsing) {
        setApiStatus('valid');
      } else {
        setApiStatus('invalid');
      }
      setLastChecked(new Date());
    } catch (error) {
      console.error('API status check failed:', error);
      setApiStatus('error');
      setLastChecked(new Date());
    }
  };

  useEffect(() => {
    checkApiStatus();
  }, []);

  const getStatusIcon = () => {
    switch (apiStatus) {
      case 'checking':
        return <RefreshCw className="h-5 w-5 text-blue-500 animate-spin" />;
      case 'valid':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'invalid':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'error':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
    }
  };

  const getStatusColor = () => {
    switch (apiStatus) {
      case 'checking':
        return 'bg-blue-100 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800';
      case 'valid':
        return 'bg-green-100 dark:bg-green-900/20 border-green-200 dark:border-green-800';
      case 'invalid':
        return 'bg-red-100 dark:bg-red-900/20 border-red-200 dark:border-red-800';
      case 'error':
        return 'bg-yellow-100 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800';
    }
  };

  const getStatusMessage = () => {
    switch (apiStatus) {
      case 'checking':
        return 'Checking Google Safe Browsing API status...';
      case 'valid':
        return 'Google Safe Browsing API is active and working properly';
      case 'invalid':
        return 'Google Safe Browsing API key is not configured or invalid';
      case 'error':
        return 'Error checking Google Safe Browsing API status';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`border-2 rounded-lg p-4 ${getStatusColor()}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {getStatusIcon()}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Google Safe Browsing API
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {getStatusMessage()}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            {showDetails ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
          <button
            onClick={checkApiStatus}
            disabled={apiStatus === 'checking'}
            className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${apiStatus === 'checking' ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {showDetails && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600"
        >
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">API Key:</span>
              <span className="font-mono text-xs">
                {import.meta.env.VITE_GOOGLE_API_KEY ? 
                  `${import.meta.env.VITE_GOOGLE_API_KEY.substring(0, 10)}...` : 
                  'Not configured'
                }
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Last Checked:</span>
              <span>{lastChecked ? lastChecked.toLocaleTimeString() : 'Never'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Service:</span>
              <span>Google Safe Browsing v4</span>
            </div>
            {apiStatus === 'valid' && (
              <div className="mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h4 className="font-medium text-green-800 dark:text-green-200 mb-2">
                  ✅ Google Safe Browsing Features Available:
                </h4>
                <ul className="text-xs text-green-700 dark:text-green-300 space-y-1">
                  <li>• Real-time malware detection</li>
                  <li>• Phishing site identification</li>
                  <li>• Unwanted software protection</li>
                  <li>• Social engineering detection</li>
                  <li>• Platform-specific threat analysis</li>
                  <li>• Cross-platform protection (Windows, Android, iOS, Chrome)</li>
                  <li>• Billions of URLs in threat database</li>
                  <li>• Instant threat intelligence updates</li>
                </ul>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ApiKeyStatus;