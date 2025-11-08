import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { motion } from 'framer-motion';

interface AnalysisResult {
  spf: boolean;
  dkim: boolean;
  dmarc: boolean;
  suspicious: boolean;
  details: string[];
}

const EmailHeaderAnalyzer: React.FC = () => {
  const [headers, setHeaders] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const analyzeHeaders = () => {
    const analysis: AnalysisResult = {
      spf: false,
      dkim: false,
      dmarc: false,
      suspicious: false,
      details: [],
    };

    // Check for SPF
    if (headers.toLowerCase().includes('spf=pass')) {
      analysis.spf = true;
      analysis.details.push('SPF authentication passed');
    } else {
      analysis.suspicious = true;
      analysis.details.push('SPF authentication failed or missing');
    }

    // Check for DKIM
    if (headers.toLowerCase().includes('dkim=pass')) {
      analysis.dkim = true;
      analysis.details.push('DKIM signature verified');
    } else {
      analysis.suspicious = true;
      analysis.details.push('DKIM signature invalid or missing');
    }

    // Check for DMARC
    if (headers.toLowerCase().includes('dmarc=pass')) {
      analysis.dmarc = true;
      analysis.details.push('DMARC policy compliant');
    } else {
      analysis.suspicious = true;
      analysis.details.push('DMARC policy not satisfied');
    }

    setResult(analysis);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
        Email Header Analysis
      </h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Paste Email Headers
          </label>
          <textarea
            value={headers}
            onChange={(e) => setHeaders(e.target.value)}
            className="w-full h-40 px-3 py-2 text-gray-700 dark:text-gray-300 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600"
            placeholder="Paste the full email headers here..."
          />
        </div>
        <button
          onClick={analyzeHeaders}
          className="w-full px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Analyze Headers
        </button>

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 space-y-4"
          >
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center">
                {result.suspicious ? (
                  <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
                ) : (
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                )}
                <span className="text-gray-900 dark:text-white font-medium">
                  {result.suspicious
                    ? 'Suspicious Headers Detected'
                    : 'Headers Look Safe'}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              {result.details.map((detail, index) => (
                <div
                  key={index}
                  className="flex items-center text-sm text-gray-600 dark:text-gray-300"
                >
                  <Info className="h-4 w-4 mr-2" />
                  {detail}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className={`p-4 rounded-lg ${result.spf ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'}`}>
                <div className="text-center">
                  <span className={`text-sm font-medium ${result.spf ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'}`}>
                    SPF
                  </span>
                </div>
              </div>
              <div className={`p-4 rounded-lg ${result.dkim ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'}`}>
                <div className="text-center">
                  <span className={`text-sm font-medium ${result.dkim ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'}`}>
                    DKIM
                  </span>
                </div>
              </div>
              <div className={`p-4 rounded-lg ${result.dmarc ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'}`}>
                <div className="text-center">
                  <span className={`text-sm font-medium ${result.dmarc ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'}`}>
                    DMARC
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default EmailHeaderAnalyzer;