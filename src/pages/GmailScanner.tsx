import React from 'react';
import GmailThreatScanner from '../components/GmailThreatScanner';

const GmailScanner: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <GmailThreatScanner />
      </div>
    </div>
  );
};

export default GmailScanner;
