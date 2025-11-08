import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Box, Torus, Text } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

interface Loading3DProps {
  message?: string;
  type?: 'scanning' | 'analyzing' | 'loading' | 'gmail' | 'google';
  progress?: number;
  size?: 'small' | 'medium' | 'large';
}

// 3D Loading Animation Component
function LoadingAnimation({ 
  type = 'loading', 
  progress = 0 
}: { 
  type: string; 
  progress: number; 
}) {
  const groupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const googleIconRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.01;
    }

    if (sphereRef.current) {
      sphereRef.current.rotation.x += 0.02;
      sphereRef.current.rotation.z += 0.01;
      
      // Pulsing effect based on type
      const pulseSpeed = type === 'scanning' ? 8 : type === 'analyzing' ? 6 : type === 'google' ? 10 : 4;
      sphereRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * pulseSpeed) * 0.1);
    }

    if (ringRef.current) {
      ringRef.current.rotation.x += 0.03;
      ringRef.current.rotation.y += 0.02;
    }

    if (particlesRef.current) {
      const speed = type === 'google' ? 0.02 : 0.005;
      particlesRef.current.rotation.y += speed;
      particlesRef.current.rotation.x += speed * 0.5;
    }

    if (googleIconRef.current && type === 'google') {
      googleIconRef.current.rotation.y += 0.04;
      googleIconRef.current.position.y = Math.sin(state.clock.elapsedTime * 4) * 0.2;
    }
  });

  const getColor = () => {
    switch (type) {
      case 'scanning':
        return '#3B82F6'; // Blue
      case 'analyzing':
        return '#8B5CF6'; // Purple
      case 'gmail':
        return '#EA4335'; // Gmail Red
      case 'google':
        return '#4285F4'; // Google Blue
      default:
        return '#6366F1'; // Indigo
    }
  };

  const getEmissiveIntensity = () => {
    const base = 0.3;
    const pulse = Math.sin(Date.now() * 0.005) * 0.2;
    return base + pulse;
  };

  // Create particles
  const particleCount = 80;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 4;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 4;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
  }

  return (
    <group ref={groupRef}>
      {/* Main Sphere */}
      <Sphere ref={sphereRef} args={[0.8, 32, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial 
          color={getColor()}
          emissive={getColor()}
          emissiveIntensity={getEmissiveIntensity()}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.9}
        />
      </Sphere>

      {/* Google Safe Browsing Icon */}
      {type === 'google' && (
        <group ref={googleIconRef} position={[0, 1.2, 0]}>
          <Box args={[0.4, 0.3, 0.1]}>
            <meshStandardMaterial 
              color="#4285F4"
              emissive="#4285F4"
              emissiveIntensity={0.7}
              transparent
              opacity={0.9}
            />
          </Box>
          <Text
            position={[0, 0, 0.1]}
            fontSize={0.1}
            color="#FFFFFF"
            anchorX="center"
            anchorY="middle"
          >
            G
          </Text>
        </group>
      )}

      {/* Gmail Icon */}
      {type === 'gmail' && (
        <group position={[0, 1.2, 0]}>
          <Box args={[0.4, 0.3, 0.1]}>
            <meshStandardMaterial 
              color="#EA4335"
              emissive="#EA4335"
              emissiveIntensity={0.7}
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
            📧
          </Text>
        </group>
      )}

      {/* Scanning Indicator */}
      {type === 'scanning' && (
        <Box args={[0.3, 0.3, 0.3]} position={[0, 1.2, 0]}>
          <meshStandardMaterial 
            color="#3B82F6"
            emissive="#3B82F6"
            emissiveIntensity={0.6}
            transparent
            opacity={0.8}
          />
        </Box>
      )}

      {/* Orbital Ring */}
      <Torus ref={ringRef} args={[1.5, 0.05, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial 
          color={getColor()}
          emissive={getColor()}
          emissiveIntensity={0.4}
          transparent
          opacity={0.7}
        />
      </Torus>

      {/* Progress Ring */}
      {progress > 0 && (
        <Torus args={[2, 0.08, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial 
            color="#10B981"
            emissive="#10B981"
            emissiveIntensity={0.5}
            transparent
            opacity={progress / 100}
          />
        </Torus>
      )}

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
          size={0.03} 
          color={getColor()}
          transparent
          opacity={0.8}
        />
      </points>

      {/* Status Text */}
      <Text
        position={[0, -1.8, 0]}
        fontSize={0.2}
        color={getColor()}
        anchorX="center"
        anchorY="middle"
      >
        {type === 'scanning' ? '🔍 Scanning...' :
         type === 'analyzing' ? '🧠 Analyzing...' :
         type === 'gmail' ? '📧 Gmail Check...' :
         type === 'google' ? '🔒 Google API...' :
         '⏳ Loading...'}
      </Text>

      {progress > 0 && (
        <Text
          position={[0, -2.2, 0]}
          fontSize={0.15}
          color="#10B981"
          anchorX="center"
          anchorY="middle"
        >
          {progress.toFixed(0)}%
        </Text>
      )}
    </group>
  );
}

const Loading3D: React.FC<Loading3DProps> = ({ 
  message = 'Loading...', 
  type = 'loading', 
  progress = 0,
  size = 'medium' 
}) => {
  const getSizeClass = () => {
    switch (size) {
      case 'small':
        return 'h-32 w-32';
      case 'large':
        return 'h-96 w-96';
      default:
        return 'h-48 w-48';
    }
  };

  const getContainerClass = () => {
    switch (size) {
      case 'small':
        return 'p-4';
      case 'large':
        return 'p-12';
      default:
        return 'p-8';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className={`flex flex-col items-center justify-center ${getContainerClass()}`}
    >
      <div className={`${getSizeClass()} relative`}>
        <Canvas
          camera={{ position: [0, 0, 5] }}
          performance={{ min: 0.5 }}
          dpr={1}
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#6366F1" />
          <LoadingAnimation type={type} progress={progress} />
        </Canvas>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center mt-4"
      >
        <p className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          {message}
        </p>
        {progress > 0 && (
          <div className="w-48 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 h-2 rounded-full"
            />
          </div>
        )}
        <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
          <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" />
          <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
          <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Loading3D;