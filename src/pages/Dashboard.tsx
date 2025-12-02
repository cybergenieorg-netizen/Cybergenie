import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search, AlertTriangle, CheckCircle, AlertCircle, Mail, Link, Shield } from 'lucide-react';
import { RootState } from '../store/store';
import { addScanResult, setScanLoading, setScanError } from '../store/slices/scanSlice';
import { backendApi } from '../lib/backendApi';
import EmailHeaderAnalyzer from '../components/EmailHeaderAnalyzer';
import PhishingStats from '../components/PhishingStats';
import RealTimeAlerts from '../components/RealTimeAlerts';
import LiveThreatFeed from '../components/LiveThreatFeed';
import RealTimeStats from '../components/RealTimeStats';
import RealTimeMonitor from '../components/RealTimeMonitor';
import ThreatIntelligence from '../components/ThreatIntelligence';
import EnhancedUrlScanner from '../components/EnhancedUrlScanner';
import ProtectionCounter from '../components/ProtectionCounter';
import ApiKeyStatus from '../components/ApiKeyStatus';
import GmailIntegration from '../components/GmailIntegration';
import Mobile3DChatbot from '../components/Mobile3DChatbot';
import UniversalChatbot from '../components/UniversalChatbot';
import { isMobile } from 'react-device-detect';

interface EmailAnalysisResult {
  isSuspicious: boolean;
  reasons: string[];
}

const Dashboard = () => {
  const dispatch = useDispatch();
  const [url, setUrl] = useState('');
  const [emailContent, setEmailContent] = useState('');
  const [showEmailChecker, setShowEmailChecker] = useState(false);
  const [emailAnalysisResult, setEmailAnalysisResult] = useState<EmailAnalysisResult | null>(null);
  const [reportUrl, setReportUrl] = useState('');
  const [reportReason, setReportReason] = useState('');
  const [showReportForm, setShowReportForm] = useState(false);
  const { loading, error } = useSelector((state: RootState) => state.scan);
  const user = useSelector((state: RootState) => state.auth.user);

  const analyzeUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    dispatch(setScanLoading(true));
    dispatch(setScanError(null));

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/analyze-url`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ url }),
        }
      );

      const result = await response.json();

      if (response.ok) {
        // Save scan result to database
        const { error: dbError } = await supabase
          .from('scans')
          .insert({
            user_id: user?.id,
            url,
            risk_level: result.risk,
            indicators: result.indicators,
          });

        if (dbError) throw dbError;

        // Also save to scan_reports for real-time features
        await supabase
          .from('scan_reports')
          .insert({
            url,
            risk_level: result.risk,
            indicators: result.indicators,
            details: result.details || {},
          });

        dispatch(addScanResult({
          url,
          risk: result.risk,
          indicators: result.indicators,
          timestamp: new Date().toISOString(),
        }));

        // Create real-time alert for high-risk URLs
        if (result.risk === 'high' && user) {
          await supabase
            .from('real_time_alerts')
            .insert({
              user_id: user.id,
              type: 'high_risk_detection',
              severity: 'high',
              message: `High-risk URL detected: ${url}`,
              data: { url, indicators: result.indicators },
            });
        }
      } else {
        throw new Error(result.error || 'Failed to analyze URL');
      }
    } catch (err) {
      dispatch(setScanError(err instanceof Error ? err.message : 'An error occurred'));
    } finally {
      dispatch(setScanLoading(false));
    }
  };

  const analyzeEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailContent) return;

    // Enhanced email analysis logic
    const suspiciousPatterns = [
      { pattern: /urgent|immediate action|account.*suspend|verify.*now/i, reason: 'Uses urgent or threatening language' },
      { pattern: /@.*@|@.*\d{3,}|[0-9]+@/i, reason: 'Suspicious sender address pattern' },
      { pattern: /bank|password|verify|login|account.*update|security.*alert/i, reason: 'Contains sensitive keywords' },
      { pattern: /http:\/\/|bit\.ly|tiny\.cc|tinyurl|short\.link/i, reason: 'Contains suspicious or shortened links' },
      { pattern: /\[click here\]|click below|download.*attachment|open.*file/i, reason: 'Contains suspicious call-to-action' },
      { pattern: /congratulations.*winner|lottery.*prize|inheritance.*fund/i, reason: 'Contains lottery or prize scam indicators' },
      { pattern: /dear.*customer|dear.*sir\/madam|dear.*valued/i, reason: 'Uses generic greetings' },
      { pattern: /act.*now|limited.*time|expires.*today/i, reason: 'Creates false sense of urgency' },
    ];

    const reasons = suspiciousPatterns
      .filter(({ pattern }) => pattern.test(emailContent))
      .map(({ reason }) => reason);

    setEmailAnalysisResult({
      isSuspicious: reasons.length > 0,
      reasons,
    });

    // Log email analysis for threat intelligence
    if (reasons.length > 0 && user) {
      await supabase
        .from('real_time_alerts')
        .insert({
          user_id: user.id,
          type: 'suspicious_email_detected',
          severity: reasons.length > 3 ? 'high' : 'medium',
          message: `Suspicious email content analyzed with ${reasons.length} risk indicators`,
          data: { indicators: reasons },
        });
    }
  };

  const reportPhishingUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportUrl || !reportReason) return;

    try {
      const { error: dbError } = await supabase
        .from('blacklist')
        .insert({
          url: reportUrl,
          added_by: user?.id,
        });

      if (dbError) throw dbError;

      // Create notification for successful report
      if (user) {
        await supabase
          .from('notifications')
          .insert({
            user_id: user.id,
            title: 'Phishing Report Submitted',
            message: `Thank you for reporting ${reportUrl}. Our team will review it shortly.`,
            type: 'success',
          });
      }

      setReportUrl('');
      setReportReason('');
      setShowReportForm(false);
      alert('Thank you for reporting! Our team will review this submission.');
    } catch (err) {
      console.error('Error reporting URL:', err);
      alert('Failed to submit report. Please try again.');
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case 'high':
        return (
          <div className="flex items-center text-red-600">
            <AlertTriangle className="h-5 w-5 mr-1" />
            High Risk
          </div>
        );
      case 'medium':
        return (
          <div className="flex items-center text-yellow-600">
            <AlertCircle className="h-5 w-5 mr-1" />
            Medium Risk
          </div>
        );
      default:
        return (
          <div className="flex items-center text-green-600">
            <CheckCircle className="h-5 w-5 mr-1" />
            Safe
          </div>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <RealTimeAlerts />
      
      {/* Protection Statistics */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Real-time Protection Statistics
        </h2>
        <ProtectionCounter />
      </div>

      {/* Quick Access to New Features */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Gmail Threat Protection
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a
            href="/gmail-scanner"
            className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white hover:shadow-xl transition-shadow group"
          >
            <div className="flex items-center justify-between mb-4">
              <Mail className="w-12 h-12" />
              <Shield className="w-8 h-8 opacity-50 group-hover:opacity-100 transition-opacity" />
            </div>
            <h3 className="text-xl font-bold mb-2">Gmail Threat Scanner</h3>
            <p className="text-blue-100">
              Connect your Gmail and scan for phishing threats in real-time
            </p>
          </a>

          <a
            href="/report-phishing"
            className="bg-gradient-to-r from-red-600 to-orange-600 rounded-xl p-6 text-white hover:shadow-xl transition-shadow group"
          >
            <div className="flex items-center justify-between mb-4">
              <AlertTriangle className="w-12 h-12" />
              <Shield className="w-8 h-8 opacity-50 group-hover:opacity-100 transition-opacity" />
            </div>
            <h3 className="text-xl font-bold mb-2">Report Phishing</h3>
            <p className="text-red-100">
              Help protect others by reporting suspicious emails and websites
            </p>
          </a>
        </div>
      </div>

      <div className="grid gap-8">
        {/* API Status */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            API Status & Configuration
          </h2>
          <ApiKeyStatus />
        </div>

        {/* Real-time Statistics */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Real-time Security Dashboard
          </h2>
          <RealTimeStats />
        </div>

        {/* Real-time Monitor */}
        <div className="mb-8">
          <RealTimeMonitor />
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Tools */}
          <div className="lg:col-span-2 space-y-8">
            {/* URL Scanner */}
            <EnhancedUrlScanner />

            {/* Email Header Analyzer */}
            <EmailHeaderAnalyzer />

            {/* Gmail Integration */}
            <GmailIntegration />

            {/* Enhanced Email Checker */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <Mail className="h-6 w-6 text-indigo-600 dark:text-indigo-400 mr-2" />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Advanced Email Phishing Analyzer
                  </h2>
                </div>
                <button
                  onClick={() => setShowEmailChecker(!showEmailChecker)}
                  className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700"
                >
                  {showEmailChecker ? 'Hide' : 'Show'}
                </button>
              </div>

              {showEmailChecker && (
                <>
                  <form onSubmit={analyzeEmail} className="mb-6">
                    <textarea
                      value={emailContent}
                      onChange={(e) => setEmailContent(e.target.value)}
                      placeholder="Paste email content here for comprehensive analysis..."
                      className="w-full h-40 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                      required
                    />
                    <button
                      type="submit"
                      className="mt-4 inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      <Search className="h-5 w-5 mr-2" />
                      Analyze Email Content
                    </button>
                  </form>

                  {emailAnalysisResult && (
                    <div
                      className={`p-4 rounded-lg ${
                        emailAnalysisResult.isSuspicious
                          ? 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400'
                          : 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                      }`}
                    >
                      <div className="flex items-center mb-2">
                        {emailAnalysisResult.isSuspicious ? (
                          <>
                            <AlertTriangle className="h-5 w-5 mr-2" />
                            <strong>Suspicious Email Detected!</strong>
                          </>
                        ) : (
                          <>
                            <CheckCircle className="h-5 w-5 mr-2" />
                            <strong>No Suspicious Patterns Detected</strong>
                          </>
                        )}
                      </div>
                      {emailAnalysisResult.isSuspicious && emailAnalysisResult.reasons.length > 0 && (
                        <div className="mt-3">
                          <p className="font-medium mb-2">Risk Indicators Found:</p>
                          <ul className="space-y-1">
                            {emailAnalysisResult.reasons.map((reason, index) => (
                              <li key={index} className="flex items-start">
                                <div className="w-1.5 h-1.5 bg-current rounded-full mt-2 mr-2 flex-shrink-0" />
                                {reason}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Report Phishing */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <Shield className="h-6 w-6 text-indigo-600 dark:text-indigo-400 mr-2" />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Report Phishing Site
                  </h2>
                </div>
                <button
                  onClick={() => setShowReportForm(!showReportForm)}
                  className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700"
                >
                  {showReportForm ? 'Hide' : 'Report a Site'}
                </button>
              </div>

              {showReportForm && (
                <form onSubmit={reportPhishingUrl} className="space-y-4">
                  <div>
                    <label htmlFor="reportUrl" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Suspicious URL
                    </label>
                    <input
                      type="url"
                      id="reportUrl"
                      value={reportUrl}
                      onChange={(e) => setReportUrl(e.target.value)}
                      placeholder="https://suspicious-site.com"
                      className="mt-1 block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="reportReason" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Reason for Reporting
                    </label>
                    <textarea
                      id="reportReason"
                      value={reportReason}
                      onChange={(e) => setReportReason(e.target.value)}
                      placeholder="Describe why you believe this site is malicious..."
                      className="mt-1 block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                      rows={3}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    <Shield className="h-5 w-5 mr-2" />
                    Submit Report
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column - Live Feed and Intelligence */}
          <div className="space-y-8">
            <LiveThreatFeed />
            <ThreatIntelligence />
            
            {/* Protection Statistics */}
            <div className="mt-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Protection Statistics
              </h2>
              <PhishingStats />
            </div>
          </div>
        </div>
      </div>
      
      {/* Chatbot */}
      <div className="fixed bottom-4 right-4 z-50">
        {isMobile ? <Mobile3DChatbot /> : <UniversalChatbot />}
      </div>
    </div>
  );
};

export default Dashboard;