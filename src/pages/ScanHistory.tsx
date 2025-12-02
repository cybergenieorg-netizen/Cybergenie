import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { AlertTriangle, CheckCircle, AlertCircle, Search } from 'lucide-react';
import { RootState } from '../store/store';
import { backendApi } from '../lib/backendApi';

interface ScanRecord {
  id: string;
  url: string;
  risk_level: string;
  indicators: string[];
  created_at: string;
}

const ScanHistory = () => {
  const [scans, setScans] = useState<ScanRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    const fetchScans = async () => {
      try {
        const { data, error } = await supabase
          .from('scans')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setScans(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch scan history');
      } finally {
        setLoading(false);
      }
    };

    fetchScans();
  }, [user]);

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

  const filteredScans = scans.filter(scan =>
    scan.url.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-4rem)]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Scan History
          </h2>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search URLs..."
              className="pl-10 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
        </div>

        {filteredScans.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8">
            No scan history found
          </p>
        ) : (
          <div className="space-y-4">
            {filteredScans.map((scan) => (
              <div
                key={scan.id}
                className="border dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white break-all">
                      {scan.url}
                    </p>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {new Date(scan.created_at).toLocaleString()}
                    </p>
                  </div>
                  <div className="ml-4">{getRiskBadge(scan.risk_level)}</div>
                </div>
                {scan.indicators && scan.indicators.length > 0 && (
                  <div className="mt-2">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      Indicators:
                    </p>
                    <ul className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {scan.indicators.map((indicator, i) => (
                        <li key={i}>• {indicator}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ScanHistory;