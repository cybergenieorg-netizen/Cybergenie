import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import PrivateRoute from './components/PrivateRoute';
import { ThemeProvider } from './contexts/ThemeContext';
import SmoothScrollProvider from './components/SmoothScrollProvider';

// Lazy load heavy components for better performance
const About = lazy(() => import('./pages/About'));
const Team = lazy(() => import('./pages/Team'));
const Careers = lazy(() => import('./pages/Careers'));
const Contact = lazy(() => import('./pages/Contact'));
const Blog = lazy(() => import('./pages/Blog'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Profile = lazy(() => import('./pages/Profile'));
const ScanHistory = lazy(() => import('./pages/ScanHistory'));
const SecurityDashboard = lazy(() => import('./pages/SecurityDashboard'));
const SecurityFeatures = lazy(() => import('./pages/SecurityFeatures'));
const Documentation = lazy(() => import('./pages/Documentation'));
const Community = lazy(() => import('./pages/Community'));
const Resources = lazy(() => import('./pages/Resources'));
const Learn = lazy(() => import('./pages/Learn'));
const Prevention = lazy(() => import('./pages/Prevention'));
const PasswordSafety = lazy(() => import('./pages/PasswordSafety'));
const AuthCallback = lazy(() => import('./pages/AuthCallback'));
const CyberSecurityDashboard = lazy(() => import('./components/CyberSecurityDashboard'));
const RealTimeAlerts = lazy(() => import('./components/RealTimeAlerts'));

// Learn sub-pages
const PhishingBasics = lazy(() => import('./pages/Learn/PhishingBasics'));
const AttackTypes = lazy(() => import('./pages/Learn/AttackTypes'));
const CaseStudies = lazy(() => import('./pages/Learn/CaseStudies'));
const SecurityGuides = lazy(() => import('./pages/Learn/SecurityGuides'));
const VideoTutorials = lazy(() => import('./pages/Learn/VideoTutorials'));

// Prevention sub-pages
const BestPractices = lazy(() => import('./pages/Prevention/BestPractices'));
const EmailSecurity = lazy(() => import('./pages/Prevention/EmailSecurity'));
const PasswordSecurity = lazy(() => import('./pages/Prevention/PasswordSecurity'));

// Resources sub-pages
const BrowserExtension = lazy(() => import('./pages/Resources/BrowserExtension'));
const SecurityNews = lazy(() => import('./pages/Resources/SecurityNews'));

// Analytics sub-pages
const RealTimeAnalytics = lazy(() => import('./pages/Analytics/RealTimeAnalytics'));
const SecurityAnalytics = lazy(() => import('./pages/Analytics/SecurityAnalytics'));
const EngagementAnalytics = lazy(() => import('./pages/Analytics/EngagementAnalytics'));

// Gmail and Phishing pages
const GmailScanner = lazy(() => import('./pages/GmailScanner'));
const ReportPhishing = lazy(() => import('./pages/ReportPhishing'));

// Loading component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-gray-600 dark:text-gray-400">Loading...</p>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <Router>
          <SmoothScrollProvider>
            <div className="min-h-screen bg-gray-50 dark:bg-gradient-to-br dark:from-gray-900 dark:via-blue-900 dark:to-purple-900 transition-colors duration-300">
              <Navbar />
            <main className="pt-16">
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/team" element={<Team />} />
                  <Route path="/careers" element={<Careers />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/privacy" element={<Privacy />} />
                  <Route path="/terms" element={<Terms />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/auth/callback" element={<AuthCallback />} />

                {/* Protected Routes */}
                <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                <Route path="/security-command-center" element={<PrivateRoute><CyberSecurityDashboard /></PrivateRoute>} />
                <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
                <Route path="/scan-history" element={<PrivateRoute><ScanHistory /></PrivateRoute>} />
                <Route path="/security-dashboard" element={<PrivateRoute><SecurityDashboard /></PrivateRoute>} />
                <Route path="/security-features" element={<PrivateRoute><SecurityFeatures /></PrivateRoute>} />
                <Route path="/alerts" element={<PrivateRoute><RealTimeAlerts /></PrivateRoute>} />
                <Route path="/gmail-scanner" element={<PrivateRoute><GmailScanner /></PrivateRoute>} />
                <Route path="/report-phishing" element={<PrivateRoute><ReportPhishing /></PrivateRoute>} />
                
                {/* Public Routes */}
                <Route path="/documentation" element={<Documentation />} />
                <Route path="/community" element={<Community />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/resources/extension" element={<BrowserExtension />} />
                <Route path="/resources/news" element={<SecurityNews />} />
                
                {/* Learn Routes */}
                <Route path="/learn" element={<Learn />} />
                <Route path="/learn/basics" element={<PhishingBasics />} />
                <Route path="/learn/attacks" element={<AttackTypes />} />
                <Route path="/learn/cases" element={<CaseStudies />} />
                <Route path="/learn/guides" element={<SecurityGuides />} />
                <Route path="/learn/videos" element={<VideoTutorials />} />
                
                {/* Prevention Routes */}
                <Route path="/prevention" element={<Prevention />} />
                <Route path="/prevention/best-practices" element={<BestPractices />} />
                <Route path="/prevention/email" element={<EmailSecurity />} />
                <Route path="/prevention/passwords" element={<PasswordSecurity />} />
                <Route path="/password-safety" element={<PasswordSafety />} />
                
                {/* Analytics Routes */}
                  <Route path="/analytics/realtime" element={<PrivateRoute><RealTimeAnalytics /></PrivateRoute>} />
                  <Route path="/analytics/security" element={<PrivateRoute><SecurityAnalytics /></PrivateRoute>} />
                  <Route path="/analytics/engagement" element={<PrivateRoute><EngagementAnalytics /></PrivateRoute>} />
                </Routes>
              </Suspense>
            </main>
              <Footer />
            </div>
          </SmoothScrollProvider>
        </Router>
      </ThemeProvider>
    </Provider>
  );
};

export default App;
