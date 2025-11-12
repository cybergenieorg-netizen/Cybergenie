import React, { useState, useEffect } from 'react';
import { Mail, Shield, AlertTriangle, CheckCircle, RefreshCw, ExternalLink, Trash2 } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';

interface GmailStatus {
  connected: boolean;
  connected_at?: string;
  message: string;
}

interface EmailThreat {
  email_id: string;
  subject: string;
  from: string;
  date: string;
  analysis: {
    is_threat: boolean;
    threat_score: number;
    threat_level: string;
    recommendation: string;
    urls_found: string[];
  };
  scanned_at: string;
}

interface ScanStats {
  total_scans: number;
  threats_detected: number;
  safe_emails: number;
  last_scan_time: string | null;
  threat_levels: Record<string, number>;
}

const GmailThreatScanner: React.FC = () => {
  const [gmailStatus, setGmailStatus] = useState<GmailStatus | null>(null);
  const [threats, setThreats] = useState<EmailThreat[]>([]);
  const [stats, setStats] = useState<ScanStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [scanning, setScanning] = useState(false);
  const user = useSelector((state: RootState) => state.auth.user);
  const token = useSelector((state: RootState) => state.auth.token);

  const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8001';

  useEffect(() => {
    if (user && token) {
      checkGmailStatus();
      fetchThreats();
      fetchStats();
    }
  }, [user, token]);

  const checkGmailStatus = async () => {
    try {
      const response = await fetch(`${backendUrl}/api/gmail/status`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setGmailStatus(data);
      }
    } catch (error) {
      console.error('Error checking Gmail status:', error);
    }
  };

  const connectGmail = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${backendUrl}/api/gmail/connect`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        // Redirect to Google OAuth
        window.location.href = data.authorization_url;
      }
    } catch (error) {
      console.error('Error connecting Gmail:', error);
    } finally {
      setLoading(false);
    }
  };

  const disconnectGmail = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${backendUrl}/api/gmail/disconnect`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        setGmailStatus({ connected: false, message: 'Gmail disconnected' });
        setThreats([]);
        setStats(null);
      }
    } catch (error) {
      console.error('Error disconnecting Gmail:', error);
    } finally {
      setLoading(false);
    }
  };

  const triggerScan = async () => {
    try {
      setScanning(true);
      const response = await fetch(`${backendUrl}/api/email/scan/trigger`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        // Wait a bit and refresh data
        setTimeout(() => {
          fetchThreats();
          fetchStats();
        }, 3000);
      }
    } catch (error) {
      console.error('Error triggering scan:', error);
    } finally {
      setScanning(false);
    }
  };

  const fetchThreats = async () => {
    try {
      const response = await fetch(`${backendUrl}/api/email/scan/threats?limit=10`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setThreats(data.threats || []);
      }
    } catch (error) {
      console.error('Error fetching threats:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch(`${backendUrl}/api/email/scan/stats`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const getThreatColor = (level: string) => {
    switch (level) {
      case 'critical': return 'text-red-600 bg-red-50';
      case 'high': return 'text-orange-600 bg-orange-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      default: return 'text-blue-600 bg-blue-50';
    }
  };

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Please log in to use Gmail Threat Scanner</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Gmail Threat Scanner</h2>
            <p className="text-blue-100">
              Real-time phishing detection for your Gmail inbox
            </p>
          </div>
          <Shield className="w-16 h-16 opacity-50" />
        </div>
      </div>

      {/* Connection Status */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Gmail Connection</h3>
          {gmailStatus?.connected ? (
            <span className="flex items-center text-green-600">
              <CheckCircle className="w-5 h-5 mr-2" />
              Connected
            </span>
          ) : (
            <span className="flex items-center text-gray-500">
              <AlertCircle className="w-5 h-5 mr-2" />
              Not Connected
            </span>
          )}
        </div>

        {!gmailStatus?.connected ? (
          <div className="text-center py-8">
            <Mail className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-600 mb-6">
              Connect your Gmail to start scanning for phishing threats
            </p>
            <button
              onClick={connectGmail}
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center mx-auto"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  <Mail className="w-5 h-5 mr-2" />
                  Connect Gmail
                </>
              )}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Connected since:</p>
                <p className="font-medium">
                  {gmailStatus.connected_at ? new Date(gmailStatus.connected_at).toLocaleString() : 'N/A'}
                </p>
              </div>
              <button
                onClick={disconnectGmail}
                disabled={loading}
                className="text-red-600 hover:text-red-700 flex items-center"
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Disconnect
              </button>
            </div>

            <button
              onClick={triggerScan}
              disabled={scanning}
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center justify-center"
            >
              {scanning ? (
                <>
                  <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                  Scanning...
                </>
              ) : (
                <>
                  <Shield className="w-5 h-5 mr-2" />
                  Scan Now
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Statistics */}
      {stats && gmailStatus?.connected && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-lg p-4">
            <div className="text-sm text-gray-600 mb-1">Total Scans</div>
            <div className="text-2xl font-bold text-blue-600">{stats.total_scans}</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4">
            <div className="text-sm text-gray-600 mb-1">Threats Detected</div>
            <div className="text-2xl font-bold text-red-600">{stats.threats_detected}</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4">
            <div className="text-sm text-gray-600 mb-1">Safe Emails</div>
            <div className="text-2xl font-bold text-green-600">{stats.safe_emails}</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4">
            <div className="text-sm text-gray-600 mb-1">Last Scan</div>
            <div className="text-sm font-medium text-gray-800">
              {stats.last_scan_time ? new Date(stats.last_scan_time).toLocaleString() : 'Never'}
            </div>
          </div>
        </div>
      )}

      {/* Threats List */}
      {gmailStatus?.connected && threats.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-red-600" />
            Detected Threats
          </h3>
          <div className="space-y-4">
            {threats.map((threat, index) => (
              <div
                key={threat.email_id}
                className="border border-red-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {threat.subject}
                    </h4>
                    <p className="text-sm text-gray-600">From: {threat.from}</p>
                    <p className="text-xs text-gray-500">{new Date(threat.date).toLocaleString()}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getThreatColor(threat.analysis.threat_level)}`}>
                    {threat.analysis.threat_level.toUpperCase()}
                  </span>
                </div>

                <div className="mt-3 p-3 bg-red-50 rounded-lg">
                  <div className="flex items-center mb-2">
                    <Shield className="w-4 h-4 mr-2 text-red-600" />
                    <span className="text-sm font-medium text-red-900">
                      Threat Score: {threat.analysis.threat_score}/100
                    </span>
                  </div>
                  <p className="text-sm text-red-800">
                    <strong>Recommendation:</strong> {threat.analysis.recommendation}
                  </p>
                  {threat.analysis.urls_found.length > 0 && (
                    <div className="mt-2">
                      <p className="text-xs text-red-700 font-medium mb-1">Suspicious URLs Found:</p>
                      <div className="space-y-1">
                        {threat.analysis.urls_found.slice(0, 3).map((url, idx) => (
                          <a
                            key={idx}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-blue-600 hover:underline flex items-center"
                          >
                            <ExternalLink className="w-3 h-3 mr-1" />
                            {url.substring(0, 50)}...
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {gmailStatus?.connected && threats.length === 0 && stats && stats.total_scans > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-500" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">All Clear!</h3>
          <p className="text-gray-600">No threats detected in your recent emails</p>
        </div>
      )}
    </div>
  );
};

export default GmailThreatScanner;
