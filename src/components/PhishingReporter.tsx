import React, { useState, useEffect } from 'react';
import { AlertTriangle, Send, CheckCircle, ExternalLink, Trash2 } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';

interface PhishingReport {
  id: string;
  report_type: string;
  url?: string;
  email_subject?: string;
  email_from?: string;
  description: string;
  status: string;
  created_at: string;
  analysis?: any;
}

const PhishingReporter: React.FC = () => {
  const [reportType, setReportType] = useState<'url' | 'email' | 'both'>('url');
  const [url, setUrl] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailFrom, setEmailFrom] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [reports, setReports] = useState<PhishingReport[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const user = useSelector((state: RootState) => state.auth.user);
  const token = useSelector((state: RootState) => state.auth.token);
  const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8001';

  useEffect(() => {
    if (user && token) {
      fetchReports();
    }
  }, [user, token]);

  const fetchReports = async () => {
    try {
      const response = await fetch(`${backendUrl}/api/phishing/reports`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setReports(data.reports || []);
      }
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!description || description.length < 10) {
      alert('Please provide a detailed description (at least 10 characters)');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`${backendUrl}/api/phishing/report`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          report_type: reportType,
          url: reportType !== 'email' ? url : undefined,
          email_subject: reportType !== 'url' ? emailSubject : undefined,
          email_from: reportType !== 'url' ? emailFrom : undefined,
          email_body: reportType !== 'url' ? emailBody : undefined,
          description
        })
      });

      if (response.ok) {
        setShowSuccess(true);
        // Reset form
        setUrl('');
        setEmailSubject('');
        setEmailFrom('');
        setEmailBody('');
        setDescription('');
        
        // Refresh reports
        fetchReports();
        
        setTimeout(() => setShowSuccess(false), 3000);
      } else {
        const error = await response.json();
        alert(`Error: ${error.detail || 'Failed to submit report'}`);
      }
    } catch (error) {
      console.error('Error submitting report:', error);
      alert('Failed to submit report. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const deleteReport = async (reportId: string) => {
    try {
      const response = await fetch(`${backendUrl}/api/phishing/reports/${reportId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        fetchReports();
      }
    } catch (error) {
      console.error('Error deleting report:', error);
    }
  };

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Please log in to report phishing attempts</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Report Phishing</h2>
            <p className="text-red-100">
              Help protect others by reporting suspicious emails and websites
            </p>
          </div>
          <AlertTriangle className="w-16 h-16 opacity-50" />
        </div>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center">
          <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
          <span className="text-green-800">Report submitted successfully! Thank you for helping protect others.</span>
        </div>
      )}

      {/* Report Form */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Submit Report</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Report Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              What are you reporting?
            </label>
            <div className="flex gap-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="url"
                  checked={reportType === 'url'}
                  onChange={(e) => setReportType(e.target.value as 'url')}
                  className="mr-2"
                />
                Suspicious URL
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="email"
                  checked={reportType === 'email'}
                  onChange={(e) => setReportType(e.target.value as 'email')}
                  className="mr-2"
                />
                Phishing Email
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="both"
                  checked={reportType === 'both'}
                  onChange={(e) => setReportType(e.target.value as 'both')}
                  className="mr-2"
                />
                Both
              </label>
            </div>
          </div>

          {/* URL Field */}
          {(reportType === 'url' || reportType === 'both') && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Suspicious URL *
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://suspicious-site.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required={reportType !== 'email'}
              />
            </div>
          )}

          {/* Email Fields */}
          {(reportType === 'email' || reportType === 'both') && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Subject
                </label>
                <input
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  placeholder="Subject of the suspicious email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sender Email
                </label>
                <input
                  type="email"
                  value={emailFrom}
                  onChange={(e) => setEmailFrom(e.target.value)}
                  placeholder="sender@example.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Body (optional)
                </label>
                <textarea
                  value={emailBody}
                  onChange={(e) => setEmailBody(e.target.value)}
                  placeholder="Paste the email content here..."
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </>
          )}

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description * (min. 10 characters)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe why you think this is phishing..."
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              minLength={10}
            />
            <p className="text-xs text-gray-500 mt-1">{description.length} characters</p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting || description.length < 10}
            className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 disabled:opacity-50 flex items-center justify-center font-semibold"
          >
            {submitting ? (
              <>Submitting Report...</>
            ) : (
              <>
                <Send className="w-5 h-5 mr-2" />
                Submit Report
              </>
            )}
          </button>
        </form>
      </div>

      {/* Previous Reports */}
      {reports.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Your Reports</h3>
          <div className="space-y-3">
            {reports.map((report) => (
              <div
                key={report.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className={`px-2 py-1 rounded text-xs font-semibold mr-2 ${
                        report.report_type === 'url' ? 'bg-blue-100 text-blue-700' :
                        report.report_type === 'email' ? 'bg-purple-100 text-purple-700' :
                        'bg-orange-100 text-orange-700'
                      }`}>
                        {report.report_type.toUpperCase()}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(report.created_at).toLocaleString()}
                      </span>
                    </div>
                    
                    {report.url && (
                      <p className="text-sm text-gray-900 mb-1">
                        <strong>URL:</strong> {report.url}
                      </p>
                    )}
                    
                    {report.email_subject && (
                      <p className="text-sm text-gray-900 mb-1">
                        <strong>Email:</strong> {report.email_subject}
                      </p>
                    )}
                    
                    <p className="text-sm text-gray-600 mt-2">{report.description}</p>
                    
                    <div className="mt-2">
                      <span className={`text-xs px-2 py-1 rounded ${
                        report.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        report.status === 'verified' ? 'bg-green-100 text-green-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        Status: {report.status}
                      </span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => deleteReport(report.id)}
                    className="text-red-600 hover:text-red-700 ml-4"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PhishingReporter;
