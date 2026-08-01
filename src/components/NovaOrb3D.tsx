'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vNormal = normal;
    vPosition = position;
    
    // Subtle, smooth pulsing displacement without vertex tearing
    float pulse = sin(position.x * 2.0 + position.y * 2.0 + uTime * 0.8) * 0.05;
    vec3 newPosition = position + normal * pulse;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.0);
    
    vec3 colorTeal = vec3(0.176, 0.831, 0.749);
    vec3 colorViolet = vec3(0.545, 0.361, 0.965);
    vec3 colorCrimson = vec3(1.0, 0.302, 0.369);

    float mixFactor = sin(vPosition.y * 1.5 + uTime * 0.4) * 0.5 + 0.5;
    vec3 baseColor = mix(colorTeal, colorViolet, mixFactor);
    baseColor = mix(baseColor, colorCrimson, fresnel * 0.4);
    
    vec3 finalColor = baseColor + fresnel * colorTeal * 1.2;

    gl_FragColor = vec4(finalColor, 0.92);
  }
`;

function AnimatedOrb() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const materialRef = useRef<THREE.ShaderMaterial>(null!);

  const uniforms = useRef({
    uTime: { value: 0 },
  });

  useFrame((state, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.12;
      meshRef.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.5, 48, 48]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms.current}
        transparent
      />
    </mesh>
  );
}

export default function NovaOrb3D({ className = "" }: { className?: string }) {
  const [hasError, setHasError] = useState(false);
  const [useVideoFallback, setUseVideoFallback] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    if (prefersReducedMotion || isMobile) {
      setUseVideoFallback(true);
    }
  }, []);

  if (hasError || useVideoFallback) {
    return <HeroVideoFallback className={className} />;
  }

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 via-purple-500/20 to-amber-500/20 blur-3xl rounded-full scale-125 opacity-50 pointer-events-none" />
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 45 }}
        onError={() => setHasError(true)}
        className="w-full h-full"
      >
        <ambientLight intensity={0.6} />
        <AnimatedOrb />
      </Canvas>
    </div>
  );
}

export function HeroVideoFallback({ className = "" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="relative w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] rounded-full overflow-hidden border border-white/10 shadow-2xl glass-card flex items-center justify-center">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/media/image/hero-poster.jpg"
          className="w-full h-full object-cover rounded-full"
        >
          <source src="/media/video/hero-orb-loop.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#2DD4BF]/20 via-[#8B5CF6]/20 to-transparent pointer-events-none" />
      </div>
    </div>
  );
}
