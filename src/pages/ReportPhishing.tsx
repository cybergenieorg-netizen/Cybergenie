import React from 'react';
import PhishingReporter from '../components/PhishingReporter';

const ReportPhishing: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <PhishingReporter />
      </div>
    </div>
  );
};

export default ReportPhishing;
