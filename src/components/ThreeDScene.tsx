import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';

const ThreeDScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const linesRef = useRef<THREE.LineSegments | null>(null);
  const mousePosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    sceneRef.current = new THREE.Scene();
    
    // Camera setup
    cameraRef.current = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    cameraRef.current.position.z = 5;

    // Renderer setup
    rendererRef.current = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: 'high-performance'
    });
    rendererRef.current.setPixelRatio(window.devicePixelRatio);
    rendererRef.current.setSize(
      containerRef.current.clientWidth,
      containerRef.current.clientHeight
    );
    containerRef.current.appendChild(rendererRef.current.domElement);

    // Create particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 3000;
    const posArray = new Float32Array(particlesCount * 3);
    const velocityArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i += 3) {
      // Create a sphere of particles
      const radius = 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      
      posArray[i] = radius * Math.sin(phi) * Math.cos(theta);
      posArray[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      posArray[i + 2] = radius * Math.cos(phi);

      // Random velocities for particle movement
      velocityArray[i] = (Math.random() - 0.5) * 0.002;
      velocityArray[i + 1] = (Math.random() - 0.5) * 0.002;
      velocityArray[i + 2] = (Math.random() - 0.5) * 0.002;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('velocity', new THREE.BufferAttribute(velocityArray, 3));

    // Create glowing particles
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.03,
      map: new THREE.TextureLoader().load('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAWJQAAFiUBSVIk8AAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAAKkSURBVFiFvddNiE5RHMfx7zPjZWYyGu+JhYXERhlRCgtqrCRbZTXFglJKWSgrZSELJRuUlVhYSFkppVAiKUnJW7wNxvtrzLyMGYvnnJrnmefe+9x75jf1X93uOf/zP9/7vJ1zzyVG0gw8xSGsxTRE+IkWXuMebuIbumMHjZE0Yh824yyO4xkSJFiOfdiBh7iGS/gQO3iEpBkbcBpbsL9QfgdHcQEf0VmI9+IQTmIV7uM8HqM7ZvAISQvO4QS2FsqvYzdu4nuZQYG0HUdwEBsL8Rs4h1cxBkSYhIs4jc2F+EWcwduyBgV6E3AKF7C+EL+Ek3hR1oAIU3EZx7CmUH4Bx/GprEGBNB2XcARrC+XncBwfyxoQYTIu4TC2Fcov4Cg+lDUo0KbgEvZjR6H8Io7gfVkDIkzEeRzErkL5ZRzA27IGBdp4nMVerC+UX8U+vClrQITxOIPd2F4ov4492FjWoEAbh1PYhS2F8ps4iJdlDYgwFiexE1sL5bdxAM/LGhRoY3AcO7GpUH4Ph/CsrAERRuEYtmNDofwBjuBpWYMCbTQOYyu2Fcoflr2+EWEkDmALNhfKn+AEnpQ1KNASbMYmbCyUP8VJPCprQIQEe7EemwrlL3AaD8saFGgJNmIt1hXKX+EMHpQ1IEKCnViDtYXy17iA+2UNCrQEa7ACqwvlb3ARd8saECHBNizDykL5O1zC7bIGBVqCzViMFYXy97iCW2UNiJBgCxZgaaH8A67hRlmDAi3BBszFkkL5R1zHjbIGREiwHrMxv1D+CTdxrawBEWK+B7Ff+38QDfxbA/7iH/7gD37jF37gO76hHW34jFYVBvyPaKCOOmqoIkUFFVRRQy9S9EEf9EV/DMAgDMYQDMUwjMAojMFYjEM9dtz/AO1JUQ+9O5s7AAAAAElFTkSuQmCC'),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexColors: false,
      opacity: 0.8,
    });

    particlesRef.current = new THREE.Points(particlesGeometry, particlesMaterial);
    sceneRef.current.add(particlesRef.current);

    // Create connecting lines
    const linesMaterial = new THREE.LineBasicMaterial({
      color: 0x4F46E5,
      transparent: true,
      opacity: 0.2,
    });

    const linesGeometry = new THREE.BufferGeometry();
    const linesPositions = new Float32Array(particlesCount * 6); // Two points per line
    linesGeometry.setAttribute('position', new THREE.BufferAttribute(linesPositions, 3));
    linesRef.current = new THREE.LineSegments(linesGeometry, linesMaterial);
    sceneRef.current.add(linesRef.current);

    // Mouse move handler
    const handleMouseMove = (event: MouseEvent) => {
      mousePosition.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mousePosition.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation
    const animate = () => {
      requestAnimationFrame(animate);

      if (particlesRef.current && linesRef.current) {
        const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
        const velocities = particlesRef.current.geometry.attributes.velocity.array as Float32Array;
        const linesPositions = linesRef.current.geometry.attributes.position.array as Float32Array;
        let lineIndex = 0;

        // Update particle positions
        for (let i = 0; i < positions.length; i += 3) {
          positions[i] += velocities[i] + mousePosition.current.x * 0.001;
          positions[i + 1] += velocities[i + 1] + mousePosition.current.y * 0.001;
          positions[i + 2] += velocities[i + 2];

          // Keep particles within bounds
          if (Math.abs(positions[i]) > 5) velocities[i] *= -1;
          if (Math.abs(positions[i + 1]) > 5) velocities[i + 1] *= -1;
          if (Math.abs(positions[i + 2]) > 5) velocities[i + 2] *= -1;

          // Create lines between nearby particles
          for (let j = i + 3; j < positions.length; j += 3) {
            const dx = positions[i] - positions[j];
            const dy = positions[i + 1] - positions[j + 1];
            const dz = positions[i + 2] - positions[j + 2];
            const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (distance < 0.5 && lineIndex < linesPositions.length - 5) {
              linesPositions[lineIndex++] = positions[i];
              linesPositions[lineIndex++] = positions[i + 1];
              linesPositions[lineIndex++] = positions[i + 2];
              linesPositions[lineIndex++] = positions[j];
              linesPositions[lineIndex++] = positions[j + 1];
              linesPositions[lineIndex++] = positions[j + 2];
            }
          }
        }

        // Update geometries
        particlesRef.current.geometry.attributes.position.needsUpdate = true;
        linesRef.current.geometry.attributes.position.needsUpdate = true;
        
        // Clear unused line positions
        for (let i = lineIndex; i < linesPositions.length; i++) {
          linesPositions[i] = 0;
        }

        // Rotate the entire scene
        particlesRef.current.rotation.y += 0.0005;
        linesRef.current.rotation.y += 0.0005;
      }

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current || !cameraRef.current || !rendererRef.current) return;

      cameraRef.current.aspect =
        containerRef.current.clientWidth / containerRef.current.clientHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(
        containerRef.current.clientWidth,
        containerRef.current.clientHeight
      );
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      containerRef.current?.removeChild(rendererRef.current!.domElement);
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 -z-10" />;
};

export default ThreeDScene;