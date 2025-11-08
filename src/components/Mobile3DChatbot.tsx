import React, { useState, useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Sphere, Box, Torus } from '@react-three/drei';
import { MessageSquare, Send, X, Mic, MicOff, Volume2, VolumeX, Minimize2, Maximize2, Shield, Search, Brain, Sparkles, Zap, AlertTriangle, CheckCircle, Mail, Lock, Globe, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpeechSynthesis, useSpeechRecognition } from '../hooks/useSpeech';
import { useGoogleSafeBrowsing } from '../hooks/useGoogleSafeBrowsing';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import Loading3D from './Loading3D';
import { api } from '../lib/api';
import * as THREE from 'three';

interface Message {
  text: string;
  isBot: boolean;
  timestamp: Date;
  type?: 'normal' | 'warning' | 'success' | 'info' | 'scan_result' | 'gmail_result';
  scanResult?: any;
  gmailResult?: any;
}

// Enhanced 3D Avatar for mobile with Google API integration
// NOTE: No changes were needed in the MobileAvatar component itself. It's well-structured.
function MobileAvatar({
  isListening,
  isSpeaking,
  aiActivity
}: {
  isListening: boolean;
  isSpeaking: boolean;
  aiActivity: 'idle' | 'thinking' | 'scanning' | 'responding' | 'gmail_analyzing';
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const brainRef = useRef<THREE.Group>(null);
  const googleIconRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.1;

      // Activity-based animations
      if (isSpeaking) {
        meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 8) * 0.05);
      } else if (isListening) {
        meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 4) * 0.03);
      } else if (aiActivity === 'scanning' || aiActivity === 'gmail_analyzing') {
        meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 6) * 0.1;
      }
    }

    if (particlesRef.current) {
      const speed = (aiActivity === 'scanning' || aiActivity === 'gmail_analyzing') ? 0.03 : 0.01;
      particlesRef.current.rotation.y += speed;
    }

    if (brainRef.current && aiActivity === 'thinking') {
      brainRef.current.rotation.y += 0.02;
      brainRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 6) * 0.1);
    }

    if (googleIconRef.current && aiActivity === 'scanning') {
      googleIconRef.current.rotation.y += 0.04;
      googleIconRef.current.position.y = 0.8 + Math.sin(state.clock.elapsedTime * 4) * 0.1;
    }
  });

  const getAvatarColor = () => {
    if (isListening) return "#3B82F6";
    if (isSpeaking) return "#10B981";
    if (aiActivity === 'thinking') return "#8B5CF6";
    if (aiActivity === 'scanning') return "#4285F4"; // Google Blue
    if (aiActivity === 'gmail_analyzing') return "#EA4335"; // Gmail Red
    return "#6366F1";
  };

  // Reduced particle count for mobile performance
  const particleCount = 40;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 3;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 3;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 3;
  }

  return (
    <group>
      {/* Main Avatar */}
      <Sphere ref={meshRef} args={[0.6, 16, 16]} position={[0, 0.2, 0]}>
        <meshStandardMaterial
          color={getAvatarColor()}
          emissive={getAvatarColor()}
          emissiveIntensity={0.3}
          roughness={0.3}
          metalness={0.7}
        />
      </Sphere>

      {/* AI Brain for thinking state */}
      {aiActivity === 'thinking' && (
        <group ref={brainRef} position={[0, 1, 0]}>
          <Box args={[0.2, 0.2, 0.2]}>
            <meshStandardMaterial
              color="#8B5CF6"
              emissive="#8B5CF6"
              emissiveIntensity={0.6}
              transparent
              opacity={0.8}
            />
          </Box>
        </group>
      )}

      {/* Google Safe Browsing icon for scanning */}
      {aiActivity === 'scanning' && (
        <group ref={googleIconRef} position={[0, 1, 0]}>
          <Box args={[0.3, 0.2, 0.1]}>
            <meshStandardMaterial
              color="#4285F4"
              emissive="#4285F4"
              emissiveIntensity={0.6}
              transparent
              opacity={0.9}
            />
          </Box>
          <Text
            position={[0, 0, 0.1]}
            fontSize={0.08}
            color="#FFFFFF"
            anchorX="center"
            anchorY="middle"
          >
            G
          </Text>
        </group>
      )}

      {/* Gmail icon for email analysis */}
      {aiActivity === 'gmail_analyzing' && (
        <group position={[0, 1, 0]}>
          <Box args={[0.3, 0.2, 0.1]}>
            <meshStandardMaterial
              color="#EA4335"
              emissive="#EA4335"
              emissiveIntensity={0.6}
              transparent
              opacity={0.9}
            />
          </Box>
          <Text
            position={[0, 0, 0.1]}
            fontSize={0.06}
            color="#FFFFFF"
            anchorX="center"
            anchorY="middle"
          >
            📧
          </Text>
        </group>
      )}

      {/* Eyes */}
      <Sphere args={[0.08, 8, 8]} position={[-0.15, 0.35, 0.5]}>
        <meshStandardMaterial color="#FFFFFF" />
      </Sphere>
      <Sphere args={[0.08, 8, 8]} position={[0.15, 0.35, 0.5]}>
        <meshStandardMaterial color="#FFFFFF" />
      </Sphere>

      {/* Pupils */}
      <Sphere args={[0.04, 8, 8]} position={[-0.15, 0.35, 0.55]}>
        <meshStandardMaterial
          color={aiActivity === 'idle' ? "#000000" : getAvatarColor()}
          emissive={aiActivity === 'idle' ? "#000000" : getAvatarColor()}
          emissiveIntensity={aiActivity === 'idle' ? 0 : 0.2}
        />
      </Sphere>
      <Sphere args={[0.04, 8, 8]} position={[0.15, 0.35, 0.55]}>
        <meshStandardMaterial
          color={aiActivity === 'idle' ? "#000000" : getAvatarColor()}
          emissive={aiActivity === 'idle' ? "#000000" : getAvatarColor()}
          emissiveIntensity={aiActivity === 'idle' ? 0 : 0.2}
        />
      </Sphere>

      {/* Floating Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.02}
          color={getAvatarColor()}
          transparent
          opacity={0.6}
        />
      </points>
    </group>
  );
}

// Optimized 3D Scene for mobile
function MobileScene({
  isListening,
  isSpeaking,
  aiActivity
}: {
  isListening: boolean;
  isSpeaking: boolean;
  aiActivity: 'idle' | 'thinking' | 'scanning' | 'responding' | 'gmail_analyzing';
}) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={0.8} />
      <pointLight position={[-5, -5, -5]} intensity={0.3} color="#4285F4" />
      <MobileAvatar isListening={isListening} isSpeaking={isSpeaking} aiActivity={aiActivity} />
    </>
  );
}

const Mobile3DChatbot: React.FC = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [aiActivity, setAiActivity] = useState<'idle' | 'thinking' | 'scanning' | 'responding' | 'gmail_analyzing'>('idle');
  const [scanProgress, setScanProgress] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Google Safe Browsing integration
  const { checkUrl, loading: scanLoading, validateApiKey, getBulkAnalysis } = useGoogleSafeBrowsing();

  // Speech synthesis and recognition
  const { speak, cancel, speaking } = useSpeechSynthesis();
  const { listen, stop, listening } = useSpeechRecognition({
    onResult: (result: string) => {
      setInput(result);
    },
    onError: (error) => {
      console.error('Speech recognition error:', error);
    }
  });

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const initialMessage: Message = {
        text: "Hi! I'm your mobile security assistant powered by Google Safe Browsing! 🛡️\n\n**What I can do:**\n\n🔍 **Real-time URL scanning** with Google's threat database\n📧 **Gmail email analysis** for phishing detection\n🛡️ **Instant threat detection** with live results\n📱 **Mobile-optimized security** guidance\n🎯 **Voice commands** for hands-free operation\n\n**Google Safe Browsing Features:**\n✅ Malware detection\n✅ Phishing protection  \n✅ Unwanted software blocking\n✅ Real-time threat intelligence\n\n**Try saying:**\n• \"Scan google.com\"\n• \"Check my Gmail\"\n• \"Is this URL safe?\"\n\nJust paste any URL or ask me anything!",
        isBot: true,
        timestamp: new Date(),
        type: 'normal'
      };
      setMessages([initialMessage]);

      // Validate Google Safe Browsing API on startup
      validateApiKey().then(isValid => {
        const statusMessage: Message = {
          text: isValid
            ? "🔗 **Google Safe Browsing API Status: ACTIVE** ✅\n\nYour protection is powered by:\n• Google's real-time threat database\n• Billions of URLs checked daily\n• Advanced malware detection\n• Phishing site identification\n• Unwanted software protection\n\n**Ready to scan!** Just paste any suspicious URL and I'll check it instantly with Google's threat intelligence."
            : "⚠️ **Google Safe Browsing API Status: FALLBACK MODE**\n\nUsing enhanced heuristic analysis:\n• Advanced pattern recognition\n• Domain reputation checking\n• URL structure analysis\n• Security indicator detection\n\n**Still protected!** I can analyze URLs using advanced security patterns and provide detailed threat analysis.",
          isBot: true,
          timestamp: new Date(),
          type: isValid ? 'success' : 'info'
        };
        setMessages(prev => [...prev, statusMessage]);
      });
    }
  }, [isOpen, validateApiKey]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const isValidUrl = (text: string): boolean => {
    try {
      new URL(text.startsWith('http') ? text : `https://${text}`);
      return true;
    } catch {
      return false;
    }
  };

  const analyzeGmailEmails = async () => {
    if (!user) {
      const errorMessage: Message = {
        text: "❌ **Authentication Required**\n\nPlease sign in to your PhishGuard account first to analyze Gmail emails.\n\n**Once signed in, I can:**\n• Connect to your Gmail securely via OAuth 2.0\n• Analyze emails for phishing threats\n• Check URLs with Google Safe Browsing\n• Provide detailed security reports\n• Monitor your email safety in real-time",
        isBot: true,
        timestamp: new Date(),
        type: 'warning'
      };
      setMessages(prev => [...prev, errorMessage]);
      return;
    }

    setAiActivity('gmail_analyzing');

    try {
      const response = await api.analyzeUrl('gmail-analysis');
      const data = response.data;

      if (response.error) {
        if (response.error.includes('No Gmail authorization')) {
          const authMessage: Message = {
            text: "🔐 **Gmail Authorization Required**\n\nTo analyze your Gmail emails with Google Safe Browsing, I need permission to access your Gmail account.\n\n**What I'll do:**\n• Read your emails (read-only access)\n• Extract and scan all URLs with Google Safe Browsing\n• Analyze content for phishing patterns\n• Check email authentication (SPF, DKIM, DMARC)\n• Provide comprehensive security reports\n\n**Your privacy is protected:**\n• Read-only access only\n• No emails stored permanently\n• Analysis happens securely\n• You can revoke access anytime\n\n**To get started:**\nGo to Dashboard → Gmail Integration → Connect Gmail",
            isBot: true,
            timestamp: new Date(),
            type: 'info'
          };
          setMessages(prev => [...prev, authMessage]);
          return;
        }
        throw new Error(response.error);
      }


      const safeEmails = data.results.filter((r: any) => r.safetyStatus === 'SAFE').length;
      const suspiciousEmails = data.results.filter((r: any) => r.safetyStatus === 'SUSPICIOUS').length;
      const unsafeEmails = data.results.filter((r: any) => r.safetyStatus === 'UNSAFE').length;

      const gmailMessage: Message = {
        text: `📧 **Gmail Security Analysis Complete** ✅\n\n**Powered by Google Safe Browsing API**\n\n**📊 Analysis Results:**\n• **Emails Analyzed:** ${data.summary.totalAnalyzed}\n• **✅ Safe:** ${safeEmails} emails\n• **⚠️ Suspicious:** ${suspiciousEmails} emails\n• **🚨 Unsafe:** ${unsafeEmails} emails\n\n${unsafeEmails > 0 ? `**🚨 URGENT ACTION REQUIRED:**\n• ${unsafeEmails} potentially dangerous emails found\n• These emails contain threats detected by Google\n• Do NOT click any links in unsafe emails\n• Consider reporting phishing attempts\n• Review detailed analysis in your dashboard\n\n` : ''}**🔍 Analysis Features:**\n• Google Safe Browsing URL validation\n• Advanced phishing pattern detection\n• Email authentication verification\n• Real-time threat intelligence\n• Comprehensive security scoring\n\n**📱 Mobile Protection:** Your Gmail is now safer with Google's threat intelligence!`,
        isBot: true,
        timestamp: new Date(),
        type: unsafeEmails > 0 ? 'warning' : 'success',
        gmailResult: data
      };

      setMessages(prev => [...prev, gmailMessage]);

      if (voiceEnabled) {
        const voiceText = unsafeEmails > 0
          ? `Gmail analysis complete using Google Safe Browsing. Found ${unsafeEmails} potentially unsafe emails out of ${data.summary.totalAnalyzed} analyzed. Please review the results carefully and avoid clicking links in unsafe emails.`
          : `Gmail analysis complete using Google Safe Browsing. All ${data.summary.totalAnalyzed} emails appear safe. No threats detected by Google's threat intelligence.`;
        speak({ text: voiceText });
      }
    } catch (error) {
      console.error('Gmail analysis error:', error);
      const errorMessage: Message = {
        text: "❌ **Gmail Analysis Failed**\n\nI couldn't analyze your Gmail emails. This might be due to:\n\n• Gmail authorization not set up\n• Google API rate limiting\n• Network connectivity issues\n• Service temporarily unavailable\n\n**To fix this:**\n• Go to Dashboard → Gmail Integration\n• Set up secure Gmail authorization\n• Ensure you're signed in to PhishGuard\n• Check your internet connection\n• Try again in a moment\n\n**I can still help with:**\n🔍 URL scanning with Google Safe Browsing\n🛡️ Security questions and guidance\n📱 Mobile protection tips",
        isBot: true,
        timestamp: new Date(),
        type: 'warning'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setAiActivity('idle');
    }
  };

  const scanUrlWithGoogleAPI = async (url: string) => {
    setAiActivity('scanning');
    setScanProgress(0);

    try {
      const normalizedUrl = url.startsWith('http') ? url : `https://${url}`;
      console.log('🔍 Scanning URL with Google Safe Browsing:', normalizedUrl);

      // Simulate progress for better UX
      const progressInterval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 100);

      const response = await api.scanUrl(normalizedUrl);
      const result = response.data;

      clearInterval(progressInterval);
      setScanProgress(100);

      setTimeout(() => setScanProgress(0), 1000);

      if (result) {
        const riskEmoji = {
          'safe': '✅',
          'low': '🟡',
          'medium': '🟠',
          'high': '🔴',
          'critical': '🚨'
        };

        const threatDescription = result.threatTypes.length > 0
          ? `\n\n**🚨 Google Threats Detected:**\n${result.threatTypes.map(t => `• ${t.replace(/_/g, ' ')}`).join('\n')}`
          : '';

        const scanMessage: Message = {
          text: `${riskEmoji[result.risk]} **Google Safe Browsing Scan Complete**\n\n**🔗 URL:** ${result.url}\n**🛡️ Status:** ${result.isSafe ? '✅ SAFE' : '⚠️ THREAT DETECTED'}\n**📊 Risk Level:** ${result.risk.toUpperCase()}\n**⚡ Response Time:** ${result.details.responseTime}ms\n**🔗 Google API:** ${result.details.googleSafeBrowsing ? '✅ Active' : '⚠️ Fallback'}\n**🎯 Quota Used:** ${result.details.apiQuotaUsed} calls${threatDescription}\n\n${result.indicators.length > 0 ? `**🔍 Security Indicators:**\n${result.indicators.slice(0, 4).map(i => `• ${i}`).join('\n')}\n\n` : ''}${result.recommendations.length > 0 ? `**💡 Recommendations:**\n${result.recommendations.slice(0, 3).map(r => `• ${r}`).join('\n')}\n\n` : ''}**🛡️ Protection Level:** ${result.details.googleSafeBrowsing ? 'Maximum (Google API)' : 'Enhanced (Heuristic)'}`,
          isBot: true,
          timestamp: new Date(),
          type: result.isSafe ? 'success' : 'warning',
          scanResult: result
        };

        setMessages(prev => [...prev, scanMessage]);

        if (voiceEnabled) {
          const voiceText = result.isSafe
            ? `Google Safe Browsing scan complete. The website appears safe with ${result.risk} risk level. No threats detected by Google's threat intelligence.`
            : `Warning! Google Safe Browsing detected threats. This website has ${result.risk} risk level with ${result.threatTypes.length} threat types detected. Avoid visiting this site.`;
          speak({ text: voiceText });
        }
      }
    } catch (error) {
      console.error('Scan error:', error);
      const errorMessage: Message = {
        text: "❌ **Google Safe Browsing Scan Failed**\n\nI couldn't scan that URL with Google Safe Browsing. This might be due to:\n\n• Network connectivity issues\n• Google API rate limiting (10,000 requests/day)\n• Invalid URL format\n• Service temporarily unavailable\n\n**What to try:**\n• Check your internet connection\n• Verify the URL format (include http:// or https://)\n• Try again in a moment\n• Ask me general security questions\n\n**Fallback Protection:**\nI can still analyze URLs using advanced heuristic patterns and security indicators for basic protection.",
        isBot: true,
        timestamp: new Date(),
        type: 'warning'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setAiActivity('idle');
      setScanProgress(0);
    }
  };

  const processAIResponse = async (userInput: string) => {
    setAiActivity('thinking');
    await new Promise(resolve => setTimeout(resolve, 500));

    setAiActivity('responding');

    try {
      // Check if input contains a URL
      const urlMatch = userInput.match(/(https?:\/\/[^\s]+|[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
      if (urlMatch && isValidUrl(urlMatch[0])) {
        await scanUrlWithGoogleAPI(urlMatch[0]);
        return;
      }

      // Check for Gmail-related requests
      if (userInput.toLowerCase().includes('gmail') ||
        userInput.toLowerCase().includes('email') ||
        userInput.toLowerCase().includes('analyze my emails') ||
        userInput.toLowerCase().includes('check my inbox')) {
        await analyzeGmailEmails();
        return;
      }

      // Enhanced rule-based responses for mobile optimization
      let response = "I'm your mobile security assistant powered by Google Safe Browsing! 🛡️\n\n**Available Commands:**\n\n🔍 **\"scan [URL]\"** - Check any website with Google's threat database\n📧 **\"check my Gmail\"** - Analyze emails for phishing threats\n🛡️ **\"security tips\"** - Get mobile protection advice\n📱 **\"mobile threats\"** - Learn about mobile-specific risks\n\n**Google Safe Browsing Protection:**\n✅ Real-time malware detection\n✅ Phishing site identification\n✅ Unwanted software blocking\n✅ Platform-specific threat analysis\n\nWhat would you like me to help you with?";
      let type: 'normal' | 'warning' | 'success' | 'info' = 'normal';

      const lowerInput = userInput.toLowerCase();

      if (lowerInput.includes('scan') || lowerInput.includes('check') || lowerInput.includes('url') || lowerInput.includes('website')) {
        response = "🔍 **Google Safe Browsing URL Scanner** 🛡️\n\nI can scan any URL for threats using Google's real-time threat database!\n\n**🔗 Google Safe Browsing Features:**\n• **Malware detection** - Identifies malicious software\n• **Phishing protection** - Spots fake websites\n• **Unwanted software** - Blocks suspicious downloads\n• **Real-time intelligence** - Latest threat data\n• **Platform protection** - Windows, Android, iOS, Chrome\n• **Mobile optimization** - Fast scanning for mobile devices\n\n**📱 How to use:**\n• Paste any URL (e.g., 'google.com' or 'https://example.com')\n• Say 'scan [website]'\n• I'll check it instantly with Google's API!\n\n**🎯 Try it now** - what URL would you like me to scan with Google Safe Browsing?";
        type = 'info';
      } else if (lowerInput.includes('gmail') || lowerInput.includes('email')) {
        response = "📧 **Gmail Security Analysis with Google Safe Browsing** 🔒\n\nI can analyze your Gmail emails for phishing and malicious content!\n\n**🛡️ Security Features:**\n• **OAuth 2.0 security** - Secure Gmail access\n• **Google Safe Browsing** - URL validation in emails\n• **Phishing detection** - Advanced pattern recognition\n• **Email authentication** - SPF, DKIM, DMARC checking\n• **Privacy protection** - Read-only access only\n• **Mobile optimized** - Fast analysis on mobile\n\n**🔍 What I analyze:**\n✅ Suspicious sender patterns\n✅ Phishing keywords and phrases\n✅ All URLs with Google Safe Browsing\n✅ Email authentication headers\n✅ Social engineering indicators\n\n**📱 To get started:**\n• Say 'analyze my emails' or 'check my Gmail'\n• Go to Dashboard → Gmail Integration\n• Authorize secure access to your Gmail\n\nWould you like me to analyze your Gmail inbox with Google's protection?";
        type = 'info';
      } else if (lowerInput.includes('google') || lowerInput.includes('api') || lowerInput.includes('safe browsing')) {
        response = "🔗 **Google Safe Browsing Integration** 🛡️\n\nI'm powered by Google's Safe Browsing API with your key!\n\n**🌐 Google Safe Browsing Provides:**\n• **Real-time threat data** from Google's massive databases\n• **Billions of URLs** checked daily worldwide\n• **Multiple threat types** - malware, phishing, unwanted software\n• **Platform protection** - Windows, Android, iOS, Chrome\n• **Instant updates** - New threats detected within minutes\n• **Mobile optimization** - Fast API responses\n\n**📧 Gmail Integration:**\n• **OAuth 2.0** secure authentication\n• **Email content analysis** for phishing\n• **URL extraction and Google scanning**\n• **Comprehensive threat reporting**\n\n**🔍 Threat Coverage:**\n✅ Malware and viruses\n✅ Phishing and social engineering\n✅ Unwanted software and PUPs\n✅ Gmail email threats\n✅ Mobile-specific threats\n\n**API Status:** Active with key `AIzaSyDmugZzoRO994M-vh4_O6BQP91bRLufdAc`\n\nJust paste any suspicious URL and I'll scan it with Google's threat intelligence!";
        type = 'success';
      } else if (lowerInput.includes('phishing') || lowerInput.includes('scam') || lowerInput.includes('fake')) {
        response = "🎣 **Mobile Phishing Protection with Google Safe Browsing** 📱\n\nPhishing attacks heavily target mobile users! Here's what to watch for:\n\n**📱 Mobile-Specific Threats:**\n• **Fake SMS messages** with malicious links\n• **Gmail phishing emails** with urgent requests\n• **App store scams** mimicking real apps\n• **Social media phishing** on mobile platforms\n• **QR code attacks** leading to malicious sites\n• **Mobile banking fraud** targeting financial apps\n\n**📧 Gmail-Specific Threats:**\n• Account suspension warnings\n• Fake security alerts\n• Urgent verification requests\n• Suspicious attachments\n• Fake Google notifications\n\n**🛡️ Google Safe Browsing Protection:**\n• **Real-time URL scanning** of all suspicious links\n• **Malware detection** in mobile downloads\n• **Phishing site identification** before you visit\n• **Cross-platform protection** for all devices\n\n**📱 Mobile Security Tips:**\n• Always verify app sources before downloading\n• Check URLs carefully before tapping links\n• Use official app stores only\n• **Let me scan suspicious URLs** with Google's API!\n• **Let me analyze your Gmail** for threats!\n\n**🔍 I can scan any suspicious links** and check your Gmail inbox for phishing attempts using Google's threat intelligence!";
        type = 'warning';
      } else if (lowerInput.includes('help') || lowerInput.includes('commands') || lowerInput.includes('what can you do')) {
        response = "🤖 **Mobile Security Assistant Commands** 📱\n\n**🔍 URL Scanning (Google Safe Browsing):**\n• Paste any URL to scan instantly\n• Say \"scan [website]\"\n• \"Is [URL] safe?\"\n• \"Check this link: [URL]\"\n\n**📧 Gmail Analysis:**\n• \"Check my Gmail\"\n• \"Analyze my emails\"\n• \"Gmail security scan\"\n• \"Email threats\"\n\n**🛡️ Security Guidance:**\n• \"Mobile security tips\"\n• \"Phishing protection\"\n• \"Password security\"\n• \"How to stay safe online\"\n\n**🎯 Quick Actions:**\n• \"Latest threats\"\n• \"Security news\"\n• \"Protection stats\"\n• \"API status\"\n\n**🔊 Voice Commands:**\n• Enable voice with the microphone button\n• Speak naturally - I understand context\n• Get audio responses for scan results\n\n**🔗 Powered by:**\n• Google Safe Browsing API\n• Advanced threat intelligence\n• Real-time protection\n• Mobile-optimized security\n\nTry asking me anything or paste a URL to scan!";
        type = 'info';
      }

      const botMessage: Message = {
        text: response,
        isBot: true,
        timestamp: new Date(),
        type
      };

      setMessages(prev => [...prev, botMessage]);

      // Voice response for mobile (if enabled)
      if (voiceEnabled && !speaking) {
        const shortResponse = response.replace(/[🔍🛡️📱🎯🤖🎣📚✅❌•📧🔗🌐📊🚨⚠️]/g, '').substring(0, 200);
        speak({ text: shortResponse, rate: 1.0, pitch: 1.0 });
      }

    } catch (error) {
      console.error('Error processing response:', error);
      const errorMessage: Message = {
        text: "❌ **Error Processing Request**\n\nI'm having trouble right now. Please try:\n\n• Asking a different question\n• Checking your internet connection\n• Refreshing the page\n• Trying a simpler command\n\n**I'm still here to help with:**\n🔍 URL scanning with Google Safe Browsing\n📧 Gmail security analysis\n🛡️ Security questions and guidance\n📱 Mobile protection tips\n\nWhat would you like to try?",
        isBot: true,
        timestamp: new Date(),
        type: 'warning'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setAiActivity('idle');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      text: input,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    await processAIResponse(currentInput);
    setIsTyping(false);
  };

  const handleVoiceInput = () => {
    if (listening) {
      stop();
    } else {
      listen();
    }
  };

  const toggleVoice = () => {
    setVoiceEnabled(!voiceEnabled);
    if (speaking) {
      cancel();
    }
  };

  const quickActions = [
    { text: "Scan URL", icon: "🔍", action: () => setInput("scan ") },
    { text: "Check Gmail", icon: "📧", action: () => setInput("analyze my emails") },
    { text: "Mobile Tips", icon: "📱", action: () => setInput("mobile security tips") },
    { text: "Google API", icon: "🔗", action: () => setInput("google safe browsing status") }
  ];

  // Gets the current status text for the avatar header
  const getAIStatusText = () => {
      if (listening) return "Listening for command...";
      if (speaking) return "Replying with audio...";
      switch (aiActivity) {
          case 'thinking': return "Analyzing your request...";
          case 'scanning': return "Scanning with Google API...";
          case 'gmail_analyzing': return "Analyzing Gmail inbox...";
          case 'responding': return "Generating response...";
          default: return "Online and ready to help.";
      }
  }

  if (!isOpen) {
    return (
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white p-4 rounded-full shadow-2xl z-50"
        style={{ width: '60px', height: '60px' }}
      >
        <div className="relative">
          <Brain className="h-6 w-6" />
          <Sparkles className="absolute -top-1 -right-1 h-3 w-3 animate-bounce" />
          <div className="absolute -bottom-1 -left-1 bg-white text-blue-600 rounded-full p-1">
            <Globe className="h-3 w-3" />
          </div>
        </div>
      </motion.button>
    );
  }

  return (
    // IMPROVEMENT: Changed to a flex column layout that fills the screen for better responsiveness.
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      // This is now a flex container that takes the full height of the screen.
      className={`fixed inset-0 bg-white dark:bg-gray-800 z-50 flex flex-col ${
        isMinimized ? 'h-16 bottom-0 top-auto' : 'h-full'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b dark:border-gray-700 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-t-lg flex-shrink-0">
        <div className="flex items-center">
          <Shield className="h-5 w-5 mr-2" />
          <div>
            <span className="font-medium text-sm">Mobile Security AI</span>
            <div className="text-xs opacity-80 flex items-center">
              <Globe className="h-3 w-3 mr-1" />
              <span>Google Safe Browsing + Gmail</span>
              {(scanLoading || aiActivity === 'scanning' || aiActivity === 'gmail_analyzing') && (
                <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse ml-2" />
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={toggleVoice}
            className={`p-1 rounded ${voiceEnabled ? 'bg-green-500' : 'bg-gray-500'} hover:opacity-80`}
          >
            {voiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="text-white hover:text-gray-200"
          >
            {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white hover:text-gray-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        // IMPROVEMENT: This container ensures the content below the header can scroll correctly.
        <div className="flex-1 flex flex-col min-h-0">
          {/* IMPROVEMENT: Re-structured the 3D Avatar area. 
            It is now a flex container to place the avatar on the right and status text on the left.
          */}
          <div className="flex items-center justify-between p-2 h-36 bg-gradient-to-b from-gray-900 to-indigo-900 flex-shrink-0">
            {/* Left Side: Status Text */}
            <div className="w-1/2 text-white p-2">
                <div className="flex items-center mb-2">
                   <div className={`w-2 h-2 rounded-full mr-2 ${
                     aiActivity === 'idle' ? 'bg-green-400' : 'bg-yellow-400 animate-pulse'
                   }`} />
                   <span className="text-xs uppercase font-semibold tracking-wider opacity-80">
                       {aiActivity.replace('_', ' ')}
                   </span>
                </div>
                <p className="text-sm font-medium h-10">{getAIStatusText()}</p>
                 <div className="flex items-center text-xs text-blue-300 mt-2">
                   <Globe className="h-3 w-3 mr-1" />
                   <span>Google API Active</span>
                 </div>
            </div>

            {/* Right Side: 3D Canvas */}
            <div className="w-1/2 h-full relative">
              {(scanLoading || aiActivity === 'scanning') && scanProgress > 0 ? (
                <div className="flex items-center justify-center h-full">
                  <Loading3D
                    message="Google Scan"
                    type="google"
                    progress={scanProgress}
                    size="small"
                  />
                </div>
              ) : aiActivity === 'gmail_analyzing' ? (
                <div className="flex items-center justify-center h-full">
                  <Loading3D
                    message="Analyzing Gmail"
                    type="gmail"
                    size="small"
                  />
                </div>
              ) : (
                <Suspense fallback={
                  <div className="flex items-center justify-center h-full text-white">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    <span className="ml-2 text-sm">Loading AI...</span>
                  </div>
                }>
                  <Canvas
                    camera={{ position: [0, 0, 3.5], fov: 50 }}
                    performance={{ min: 0.5 }}
                    dpr={1}
                  >
                    <MobileScene isListening={listening} isSpeaking={speaking} aiActivity={aiActivity} />
                  </Canvas>
                </Suspense>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="p-2 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-700 flex-shrink-0">
            <div className="grid grid-cols-2 gap-2">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.action}
                  className="flex items-center justify-center px-3 py-2 bg-white dark:bg-gray-600 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-500 transition-colors"
                >
                  <span className="mr-2">{action.icon}</span>
                  {action.text}
                </button>
              ))}
            </div>
          </div>

          {/* Messages */}
          {/* IMPROVEMENT: Changed from fixed height to flex-1 to take available space and allow scrolling */}
          <div className="flex-1 p-3 overflow-y-auto">
            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`mb-3 flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-lg text-sm ${
                      message.isBot
                        ? message.type === 'warning'
                          ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200'
                          : message.type === 'success'
                          ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200'
                          : message.type === 'info'
                          ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
                        : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white'
                    }`}
                  >
                    <p className="whitespace-pre-line" dangerouslySetInnerHTML={{ __html: message.text.replace(/\n/g, '<br />') }} />
                    <div className="text-xs opacity-75 mt-1 flex items-center justify-between">
                      <span>{message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      {(message.scanResult || message.gmailResult) && (
                        <div className="flex items-center">
                          <Globe className="h-3 w-3 mr-1" />
                          <span>Google Verified</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center space-x-2 text-gray-500 dark:text-gray-400"
              >
                <Brain className="h-4 w-4 animate-pulse" />
                <span className="text-sm">AI is {
                  aiActivity === 'gmail_analyzing' ? 'analyzing Gmail with Google API' :
                  aiActivity === 'scanning' ? 'scanning with Google Safe Browsing' :
                  aiActivity
                }...</span>
                <div className="flex space-x-1">
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" />
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t dark:border-gray-700 flex-shrink-0 bg-white dark:bg-gray-800">
            <form onSubmit={handleSubmit}>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask, or paste a URL to scan..."
                  className="flex-1 p-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
                {voiceEnabled && (
                  <button
                    type="button"
                    onClick={handleVoiceInput}
                    className={`p-2 rounded-lg transition-colors ${
                      listening
                        ? 'bg-red-500 text-white animate-pulse'
                        : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                  </button>
                )}
                <button
                  type="submit"
                  disabled={isTyping || scanLoading || aiActivity === 'gmail_analyzing' || aiActivity === 'scanning'}
                  className="p-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {(scanLoading || aiActivity === 'gmail_analyzing' || aiActivity === 'scanning') ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </button>
              </div>
              <div className="mt-1 text-xs text-gray-500 dark:text-gray-400 text-center">
                {listening ? '🎤 Listening...' :
                  speaking ? '🔊 Speaking...' :
                  scanLoading || aiActivity === 'scanning' ? '🔍 Google Safe Browsing scanning...' :
                  aiActivity === 'gmail_analyzing' ? '📧 Analyzing Gmail emails...' :
                  `📱 Mobile AI • Voice: ${voiceEnabled ? 'On' : 'Off'} • Google Safe Browsing Ready`}
              </div>
            </form>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default Mobile3DChatbot;