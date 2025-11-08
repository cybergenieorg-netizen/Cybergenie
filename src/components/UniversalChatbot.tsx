import React, { useState, useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Sphere, Box, Torus } from '@react-three/drei';
import { MessageSquare, Send, X, MinusSquare, Maximize2, Mic, MicOff, Volume2, VolumeX, Settings, Brain, Sparkles, Zap, Shield, AlertTriangle, BookOpen, Search, Globe, Users, TrendingUp, Eye, Lock, Key, Mail, Smartphone, Monitor, Tablet } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpeechSynthesis, useSpeechRecognition } from '../hooks/useSpeech';
import { useRealTimeEngagement } from '../hooks/useRealTimeEngagement';
import { isMobile, isTablet, isDesktop, browserName, osName } from 'react-device-detect';
import { useMediaQuery } from 'react-responsive';
import { api } from '../lib/api';
import * as THREE from 'three';

interface Message {
  text: string;
  isBot: boolean;
  timestamp: Date;
  type?: 'normal' | 'warning' | 'success' | 'info';
  suggestions?: string[];
  resources?: {
    title: string;
    url: string;
    type: string;
    icon?: string;
  }[];
  category?: string;
  confidence?: number;
  analysis?: {
    sentiment: 'positive' | 'neutral' | 'negative';
    intent: string;
    entities: string[];
  };
}

// Enhanced 3D Avatar Component with device-specific optimizations
function Avatar({ isListening, isSpeaking, aiActivity, deviceType }: { 
  isListening: boolean; 
  isSpeaking: boolean; 
  aiActivity: 'idle' | 'thinking' | 'analyzing' | 'responding';
  deviceType: 'mobile' | 'tablet' | 'desktop';
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const brainRef = useRef<THREE.Group>(null);
  
  // Reduce complexity for mobile devices
  const particleCount = deviceType === 'mobile' ? 50 : deviceType === 'tablet' ? 100 : 150;
  const animationSpeed = deviceType === 'mobile' ? 0.5 : 1;
  
  useFrame((state) => {
    if (meshRef.current) {
      // Base rotation and floating
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * animationSpeed) * 0.1;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2 * animationSpeed) * 0.1;
      
      // Activity-based animations
      if (isSpeaking) {
        meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 10 * animationSpeed) * 0.05);
      } else if (isListening) {
        meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 5 * animationSpeed) * 0.03);
      } else if (aiActivity === 'thinking') {
        meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 3 * animationSpeed) * 0.1;
      }
    }
    
    if (particlesRef.current) {
      const speed = (aiActivity === 'analyzing' ? 0.02 : 0.01) * animationSpeed;
      particlesRef.current.rotation.y += speed;
      particlesRef.current.rotation.x += speed * 0.5;
    }

    if (brainRef.current) {
      if (aiActivity === 'thinking' || aiActivity === 'analyzing') {
        brainRef.current.rotation.y += 0.03 * animationSpeed;
        brainRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 8 * animationSpeed) * 0.1);
      }
    }
  });

  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 4;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 4;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
  }

  const getAvatarColor = () => {
    if (isListening) return "#3B82F6";
    if (isSpeaking) return "#10B981";
    if (aiActivity === 'thinking') return "#8B5CF6";
    if (aiActivity === 'analyzing') return "#F59E0B";
    return "#6366F1";
  };

  const getEmissiveIntensity = () => {
    if (aiActivity === 'analyzing') return 0.5;
    if (aiActivity === 'thinking') return 0.4;
    if (isListening || isSpeaking) return 0.3;
    return 0.2;
  };

  return (
    <group>
      {/* Main Avatar */}
      <Sphere ref={meshRef} args={[0.8, deviceType === 'mobile' ? 16 : 32, deviceType === 'mobile' ? 16 : 32]} position={[0, 0, 0]}>
        <meshStandardMaterial 
          color={getAvatarColor()}
          emissive={getAvatarColor()}
          emissiveIntensity={getEmissiveIntensity()}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
      
      {/* AI Brain Visualization - simplified for mobile */}
      {deviceType !== 'mobile' && (
        <group ref={brainRef} position={[0, 0, 0]}>
          <Box args={[0.3, 0.3, 0.3]} position={[0, 0.3, 0]}>
            <meshStandardMaterial 
              color="#EC4899" 
              emissive="#EC4899"
              emissiveIntensity={aiActivity === 'thinking' ? 0.6 : 0.2}
              transparent
              opacity={0.7}
            />
          </Box>
          <Box args={[0.2, 0.2, 0.2]} position={[-0.3, 0.2, 0]}>
            <meshStandardMaterial 
              color="#8B5CF6" 
              emissive="#8B5CF6"
              emissiveIntensity={aiActivity === 'analyzing' ? 0.6 : 0.2}
              transparent
              opacity={0.6}
            />
          </Box>
          <Box args={[0.2, 0.2, 0.2]} position={[0.3, 0.2, 0]}>
            <meshStandardMaterial 
              color="#06B6D4" 
              emissive="#06B6D4"
              emissiveIntensity={aiActivity === 'responding' ? 0.6 : 0.2}
              transparent
              opacity={0.6}
            />
          </Box>
        </group>
      )}
      
      {/* Eyes */}
      <Sphere args={[0.1, 16, 16]} position={[-0.2, 0.2, 0.7]}>
        <meshStandardMaterial color="#FFFFFF" />
      </Sphere>
      <Sphere args={[0.1, 16, 16]} position={[0.2, 0.2, 0.7]}>
        <meshStandardMaterial color="#FFFFFF" />
      </Sphere>
      
      {/* Pupils with activity indicators */}
      <Sphere args={[0.05, 16, 16]} position={[-0.2, 0.2, 0.75]}>
        <meshStandardMaterial 
          color={aiActivity === 'idle' ? "#000000" : getAvatarColor()}
          emissive={aiActivity === 'idle' ? "#000000" : getAvatarColor()}
          emissiveIntensity={aiActivity === 'idle' ? 0 : 0.3}
        />
      </Sphere>
      <Sphere args={[0.05, 16, 16]} position={[0.2, 0.2, 0.75]}>
        <meshStandardMaterial 
          color={aiActivity === 'idle' ? "#000000" : getAvatarColor()}
          emissive={aiActivity === 'idle' ? "#000000" : getAvatarColor()}
          emissiveIntensity={aiActivity === 'idle' ? 0 : 0.3}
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
          size={deviceType === 'mobile' ? 0.02 : 0.03} 
          color={getAvatarColor()}
          transparent
          opacity={0.8}
        />
      </points>
      
      {/* Orbital Rings - reduced for mobile */}
      <Torus args={[1.5, 0.02, 16, deviceType === 'mobile' ? 50 : 100]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial 
          color={getAvatarColor()}
          transparent 
          opacity={0.4}
          emissive={getAvatarColor()}
          emissiveIntensity={0.2}
        />
      </Torus>
      
      {deviceType !== 'mobile' && (
        <>
          <Torus args={[2, 0.01, 16, 100]} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
            <meshStandardMaterial 
              color="#8B5CF6" 
              transparent 
              opacity={0.3}
              emissive="#7C3AED"
              emissiveIntensity={aiActivity === 'thinking' ? 0.4 : 0.1}
            />
          </Torus>

          <Torus args={[2.5, 0.015, 16, 100]} rotation={[Math.PI / 6, Math.PI / 3, 0]}>
            <meshStandardMaterial 
              color="#EC4899" 
              transparent 
              opacity={0.2}
              emissive="#EC4899"
              emissiveIntensity={aiActivity === 'analyzing' ? 0.4 : 0.1}
            />
          </Torus>
        </>
      )}
      
      {/* Status Text */}
      <Text
        position={[0, -1.5, 0]}
        fontSize={deviceType === 'mobile' ? 0.15 : 0.2}
        color={getAvatarColor()}
        anchorX="center"
        anchorY="middle"
      >
        {isListening ? "🎤 Listening..." : 
         isSpeaking ? "🔊 Speaking..." : 
         aiActivity === 'thinking' ? "🧠 Thinking..." :
         aiActivity === 'analyzing' ? "🔍 Analyzing..." :
         aiActivity === 'responding' ? "💬 Responding..." :
         "🤖 AI Assistant"}
      </Text>
    </group>
  );
}

// Enhanced 3D Scene Component with device optimization
function Scene({ isListening, isSpeaking, aiActivity, deviceType }: { 
  isListening: boolean; 
  isSpeaking: boolean; 
  aiActivity: 'idle' | 'thinking' | 'analyzing' | 'responding';
  deviceType: 'mobile' | 'tablet' | 'desktop';
}) {
  return (
    <>
      <ambientLight intensity={deviceType === 'mobile' ? 0.4 : 0.6} />
      <pointLight position={[10, 10, 10]} intensity={deviceType === 'mobile' ? 0.8 : 1.2} />
      {deviceType !== 'mobile' && (
        <>
          <pointLight position={[-10, -10, -10]} intensity={0.8} color="#6366F1" />
          <pointLight position={[0, 10, -10]} intensity={0.6} color="#EC4899" />
        </>
      )}
      <Avatar isListening={isListening} isSpeaking={isSpeaking} aiActivity={aiActivity} deviceType={deviceType} />
      <OrbitControls 
        enableZoom={false} 
        enablePan={false} 
        autoRotate 
        autoRotateSpeed={deviceType === 'mobile' ? 0.25 : 0.5}
        enableDamping={true}
        dampingFactor={0.05}
      />
    </>
  );
}

const UniversalChatbot = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [context, setContext] = useState<{ role: string; content: string; }[]>([]);
  const [showQuickActions, setShowQuickActions] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [aiActivity, setAiActivity] = useState<'idle' | 'thinking' | 'analyzing' | 'responding'>('idle');
  const [conversationMode, setConversationMode] = useState<'casual' | 'expert' | 'educational'>('casual');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Device detection and responsive hooks
  const isSmallScreen = useMediaQuery({ maxWidth: 768 });
  const isMediumScreen = useMediaQuery({ maxWidth: 1024 });
  const deviceType = isMobile ? 'mobile' : isTablet ? 'tablet' : 'desktop';

  // Real-time engagement tracking
  const { updateEngagement } = useRealTimeEngagement();

  // Enhanced speech synthesis and recognition
  const { speak, cancel, speaking } = useSpeechSynthesis();
  const { listen, stop, listening } = useSpeechRecognition({
    onResult: (result: string) => {
      setInput(result);
      updateEngagement('interaction');
    },
    onError: (error) => {
      console.error('Speech recognition error:', error);
    },
    continuous: false,
    interimResults: false
  });

  // Device-specific sizing
  const getChatbotSize = () => {
    if (isSmallScreen) return { width: 'w-full', height: 'h-[500px]', position: 'fixed bottom-0 left-0 right-0' };
    if (isMediumScreen) return { width: 'w-80', height: 'h-[600px]', position: 'fixed bottom-4 right-4' };
    return { width: 'w-96', height: 'h-[700px]', position: 'fixed bottom-4 right-4' };
  };

  const chatbotSize = getChatbotSize();

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const deviceInfo = `${browserName} on ${osName} (${deviceType})`;
      const initialMessage: Message = {
        text: `Hello! I'm your AI security assistant, optimized for your ${deviceType} device. I can help you with cybersecurity questions using voice or text, analyze threats in real-time, and provide personalized security recommendations. How can I protect your digital life today?`,
        isBot: true,
        timestamp: new Date(),
        type: 'normal',
        category: 'guide',
        confidence: 0.95,
        analysis: {
          sentiment: 'positive',
          intent: 'greeting',
          entities: ['security', 'AI', 'protection', deviceType]
        },
        suggestions: [
          "Analyze a suspicious URL",
          "Check email for phishing",
          "Latest security threats",
          "Password security tips"
        ],
        resources: [
          {
            title: "Security Basics Guide",
            url: "/learn/basics",
            type: "guide",
            icon: "book"
          },
          {
            title: "Quick Security Check",
            url: "/prevention",
            type: "tool",
            icon: "shield"
          },
          {
            title: "Threat Scanner",
            url: "/dashboard",
            type: "tool",
            icon: "search"
          }
        ]
      };
      setMessages([initialMessage]);
      
      if (autoSpeak && voiceEnabled && !isMobile) { // Disable auto-speak on mobile to save battery
        speak({ text: `Hello! I'm your AI security assistant, optimized for ${deviceType}. How can I help protect you today?` });
      }

      // Track chatbot opening
      updateEngagement('interaction');
    }
  }, [isOpen, autoSpeak, voiceEnabled, speak, deviceType, updateEngagement]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Enhanced AI response processing with device awareness
  const processAIResponse = async (userInput: string) => {
    setAiActivity('thinking');
    await new Promise(resolve => setTimeout(resolve, deviceType === 'mobile' ? 300 : 500));
    
    setAiActivity('analyzing');
    await new Promise(resolve => setTimeout(resolve, deviceType === 'mobile' ? 500 : 800));
    
    setAiActivity('responding');
    
    try {
      const response = await api.chatWithAI(userInput, context);
      
      if (response.data) {
        const data = response.data;
        const botMessage: Message = {
          text: data.response,
          isBot: true,
          timestamp: new Date(),
          type: data.type || 'normal',
          category: data.category,
          suggestions: data.suggestions,
          resources: data.resources,
          confidence: data.confidence || 0.8,
          analysis: {
            sentiment: data.sentiment || 'neutral',
            intent: data.intent || 'information_request',
            entities: data.entities || []
          }
        };

        setMessages(prev => [...prev, botMessage]);
        setContext(prev => [
          ...prev,
          { role: 'user', content: userInput },
          { role: 'assistant', content: data.response }
        ]);

        // Enhanced voice response with device-specific settings
        if (autoSpeak && voiceEnabled && !isMobile) {
          const speechOptions = {
            rate: data.type === 'warning' ? 0.9 : 1.0,
            pitch: data.type === 'success' ? 1.1 : 1.0,
            volume: 0.8
          };
          speak({ text: data.response, ...speechOptions });
        }

        // Track AI interaction
        updateEngagement('interaction');
      } else {
        throw new Error(response.error || 'Failed to get response');
      }
    } catch (error) {
      console.error('Error getting AI response:', error);
      const errorMessage: Message = {
        text: "I apologize, but I encountered an error processing your request. Please try asking your question again, or check your connection.",
        isBot: true,
        timestamp: new Date(),
        type: 'warning',
        category: 'error',
        confidence: 0.5
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setAiActivity('idle');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setShowQuickActions(false);
    const userMessage: Message = {
      text: input,
      isBot: false,
      timestamp: new Date(),
      analysis: {
        sentiment: 'neutral',
        intent: 'user_query',
        entities: []
      }
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    await processAIResponse(currentInput);
    setIsTyping(false);

    // Track message sent
    updateEngagement('interaction');
  };

  const handleVoiceInput = () => {
    if (listening) {
      stop();
    } else {
      listen();
      updateEngagement('interaction');
    }
  };

  const toggleVoice = () => {
    setVoiceEnabled(!voiceEnabled);
    if (speaking) {
      cancel();
    }
    updateEngagement('interaction');
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
    const syntheticEvent = {
      preventDefault: () => {},
      target: { value: suggestion }
    } as React.FormEvent;
    handleSubmit(syntheticEvent);
  };

  const getDeviceIcon = () => {
    if (isMobile) return <Smartphone className="h-4 w-4" />;
    if (isTablet) return <Tablet className="h-4 w-4" />;
    return <Monitor className="h-4 w-4" />;
  };

  const quickActions = [
    { text: "Scan URL", icon: "🔍", action: "/dashboard", category: "security" },
    { text: "Security Check", icon: "🛡️", action: "/prevention", category: "protection" },
    { text: "Learn Threats", icon: "📚", action: "/learn", category: "education" },
    { text: "Latest News", icon: "📰", action: "/resources/news", category: "intelligence" }
  ];

  const conversationModes = [
    { id: 'casual', name: 'Casual', icon: '😊', description: 'Friendly and approachable' },
    { id: 'expert', name: 'Expert', icon: '🎓', description: 'Technical and detailed' },
    { id: 'educational', name: 'Educational', icon: '📖', description: 'Learning focused' }
  ];

  if (!isOpen) {
    return (
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => {
          setIsOpen(true);
          updateEngagement('interaction');
        }}
        className={`${chatbotSize.position} bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 group z-50`}
      >
        <Brain className="h-6 w-6 group-hover:animate-pulse" />
        <Sparkles className="absolute -top-1 -right-1 h-4 w-4 animate-bounce" />
        {/* Device indicator */}
        <div className="absolute -bottom-1 -left-1 bg-white text-indigo-600 rounded-full p-1">
          {getDeviceIcon()}
        </div>
      </motion.button>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${chatbotSize.position} ${chatbotSize.width} bg-white dark:bg-gray-800 rounded-lg shadow-2xl transition-all duration-300 z-50 ${
        isMinimized ? 'h-16' : chatbotSize.height
      } ${isSmallScreen ? 'rounded-b-none' : ''}`}
    >
      {/* Enhanced Header with device info */}
      <div className="flex items-center justify-between p-4 border-b dark:border-gray-700 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-t-lg">
        <div className="flex items-center">
          <Brain className="h-5 w-5 mr-2" />
          <div>
            <span className="font-medium text-sm">AI Security Assistant</span>
            <div className="flex items-center text-xs opacity-80">
              {getDeviceIcon()}
              <span className="ml-1">{deviceType} • {browserName}</span>
            </div>
          </div>
          <Sparkles className="h-4 w-4 ml-2 animate-pulse" />
          {aiActivity !== 'idle' && (
            <div className="ml-2 flex items-center">
              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse mr-1" />
              <span className="text-xs capitalize">{aiActivity}</span>
            </div>
          )}
        </div>
        <div className="flex items-center space-x-2">
          {!isMobile && (
            <button
              onClick={toggleVoice}
              className={`p-1 rounded ${voiceEnabled ? 'bg-green-500' : 'bg-gray-500'} hover:opacity-80`}
              title={voiceEnabled ? 'Voice enabled' : 'Voice disabled'}
            >
              {voiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>
          )}
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="text-white hover:text-gray-200"
          >
            {isMinimized ? <Maximize2 className="h-4 w-4" /> : <MinusSquare className="h-4 w-4" />}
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
        <>
          {/* Enhanced 3D Avatar with device optimization */}
          <div className={`${isSmallScreen ? 'h-32' : 'h-48'} bg-gradient-to-b from-gray-900 via-purple-900 to-indigo-900 relative overflow-hidden`}>
            <Suspense fallback={
              <div className="flex items-center justify-center h-full text-white">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                <span className="ml-2">Loading AI Avatar...</span>
              </div>
            }>
              <Canvas 
                camera={{ position: [0, 0, 5] }}
                performance={{ min: 0.5 }}
                dpr={deviceType === 'mobile' ? 1 : window.devicePixelRatio}
              >
                <Scene isListening={listening} isSpeaking={speaking} aiActivity={aiActivity} deviceType={deviceType} />
              </Canvas>
            </Suspense>
            
            {/* AI Status Overlay */}
            <div className="absolute top-2 left-2 bg-black bg-opacity-50 rounded-lg p-2">
              <div className="flex items-center text-white text-xs">
                <div className={`w-2 h-2 rounded-full mr-2 ${
                  aiActivity === 'idle' ? 'bg-green-400' :
                  aiActivity === 'thinking' ? 'bg-yellow-400 animate-pulse' :
                  aiActivity === 'analyzing' ? 'bg-blue-400 animate-pulse' :
                  'bg-purple-400 animate-pulse'
                }`} />
                <span>AI: {aiActivity}</span>
              </div>
            </div>

            {/* Device optimization indicator */}
            <div className="absolute top-2 right-2 bg-black bg-opacity-50 rounded-lg p-2">
              <div className="flex items-center text-white text-xs">
                {getDeviceIcon()}
                <span className="ml-1">Optimized</span>
              </div>
            </div>
          </div>

          {/* Conversation Mode Selector - simplified for mobile */}
          {!isSmallScreen && (
            <div className="p-2 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
              <div className="flex space-x-1">
                {conversationModes.map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setConversationMode(mode.id as any)}
                    className={`flex-1 px-2 py-1 rounded text-xs transition-colors ${
                      conversationMode === mode.id
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500'
                    }`}
                    title={mode.description}
                  >
                    <span className="mr-1">{mode.icon}</span>
                    {mode.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Enhanced Messages with device-optimized layout */}
          <div className={`p-4 overflow-y-auto ${isSmallScreen ? 'h-48' : 'h-64'}`}>
            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={`mb-4 flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.isBot
                        ? message.type === 'warning'
                          ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200'
                          : message.type === 'success'
                          ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200'
                          : message.type === 'info'
                          ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
                        : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                    }`}
                  >
                    {message.isBot && (
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <Brain className="h-4 w-4 mr-2" />
                          <span className="font-medium text-xs">AI Assistant</span>
                        </div>
                        {message.confidence && (
                          <div className="flex items-center">
                            <span className="text-xs opacity-75">
                              {Math.round(message.confidence * 100)}% confident
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                    <p className={`${isSmallScreen ? 'text-sm' : 'text-sm'} whitespace-pre-line`}>{message.text}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs opacity-75">
                        {message.timestamp.toLocaleTimeString()}
                      </span>
                      {message.analysis && !isSmallScreen && (
                        <div className="flex items-center space-x-2 text-xs opacity-75">
                          <span>😊 {message.analysis.sentiment}</span>
                          <span>🎯 {message.analysis.intent}</span>
                        </div>
                      )}
                    </div>

                    {message.isBot && message.suggestions && (
                      <div className="mt-3 space-y-2">
                        <p className="text-xs font-medium">Suggested topics:</p>
                        <div className="flex flex-wrap gap-1">
                          {message.suggestions.map((suggestion, i) => (
                            <button
                              key={i}
                              onClick={() => handleSuggestionClick(suggestion)}
                              className="text-xs px-2 py-1 rounded-full bg-white dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-500 transition-colors"
                            >
                              {suggestion}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {message.isBot && message.resources && !isSmallScreen && (
                      <div className="mt-3 space-y-1">
                        <p className="text-xs font-medium">Related resources:</p>
                        {message.resources.map((resource, i) => (
                          <a
                            key={i}
                            href={resource.url}
                            className="flex items-center text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
                          >
                            <span className="mr-1">🔗</span>
                            {resource.title}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {showQuickActions && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4"
              >
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Quick Actions:
                </p>
                <div className={`grid ${isSmallScreen ? 'grid-cols-2' : 'grid-cols-2'} gap-2`}>
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => navigate(action.action)}
                      className="flex items-center px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    >
                      <span className="mr-2">{action.icon}</span>
                      <div className="text-left">
                        <div className="font-medium">{action.text}</div>
                        {!isSmallScreen && (
                          <div className="text-xs opacity-75">{action.category}</div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center space-x-2 text-gray-500 dark:text-gray-400"
              >
                <Brain className="h-4 w-4 animate-pulse" />
                <span className="text-sm">AI is {aiActivity}...</span>
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Enhanced Input with device-specific features */}
          <form onSubmit={handleSubmit} className="p-4 border-t dark:border-gray-700">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything about security..."
                className={`flex-1 p-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${isSmallScreen ? 'text-sm' : ''}`}
              />
              {!isMobile && voiceEnabled && (
                <button
                  type="button"
                  onClick={handleVoiceInput}
                  className={`p-2 rounded-lg transition-colors ${
                    listening 
                      ? 'bg-red-500 text-white animate-pulse' 
                      : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500'
                  }`}
                  title={listening ? 'Stop listening' : 'Start voice input'}
                >
                  {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                </button>
              )}
              <button
                type="submit"
                disabled={isTyping}
                className="p-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-colors disabled:opacity-50"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 text-center">
              {listening ? '🎤 Listening for voice input...' : 
               speaking ? '🔊 AI is speaking...' :
               `${deviceType} optimized • ${conversationModes.find(m => m.id === conversationMode)?.name} mode • Voice: ${voiceEnabled && !isMobile ? 'On' : 'Off'}`}
            </div>
          </form>
        </>
      )}
    </motion.div>
  );
};

export default UniversalChatbot;