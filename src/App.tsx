import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Team from './pages/Team';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import ScanHistory from './pages/ScanHistory';
import SecurityDashboard from './pages/SecurityDashboard';
import SecurityFeatures from './pages/SecurityFeatures';
import Documentation from './pages/Documentation';
import Community from './pages/Community';
import Resources from './pages/Resources';
import Learn from './pages/Learn';
import Prevention from './pages/Prevention';
import PasswordSafety from './pages/PasswordSafety';
import AuthCallback from './pages/AuthCallback';
import CyberSecurityDashboard from './components/CyberSecurityDashboard';
import SmoothScrollProvider from './components/SmoothScrollProvider';
import RealTimeAlerts from './components/RealTimeAlerts';
import PrivateRoute from './components/PrivateRoute';
import { ThemeProvider } from './contexts/ThemeContext';

// Learn sub-pages
import PhishingBasics from './pages/Learn/PhishingBasics';
import AttackTypes from './pages/Learn/AttackTypes';
import CaseStudies from './pages/Learn/CaseStudies';
import SecurityGuides from './pages/Learn/SecurityGuides';
import VideoTutorials from './pages/Learn/VideoTutorials';

// Prevention sub-pages
import BestPractices from './pages/Prevention/BestPractices';
import EmailSecurity from './pages/Prevention/EmailSecurity';
import PasswordSecurity from './pages/Prevention/PasswordSecurity';

// Resources sub-pages
import BrowserExtension from './pages/Resources/BrowserExtension';
import SecurityNews from './pages/Resources/SecurityNews';

// Analytics sub-pages
import RealTimeAnalytics from './pages/Analytics/RealTimeAnalytics';
import SecurityAnalytics from './pages/Analytics/SecurityAnalytics';
import EngagementAnalytics from './pages/Analytics/EngagementAnalytics';

// Gmail and Phishing pages
import GmailScanner from './pages/GmailScanner';
import ReportPhishing from './pages/ReportPhishing';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <Router>
          <SmoothScrollProvider>
            <div className="min-h-screen bg-gray-50 dark:bg-gradient-to-br dark:from-gray-900 dark:via-blue-900 dark:to-purple-900 transition-colors duration-300">
              <Navbar />
            <main className="pt-16">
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
