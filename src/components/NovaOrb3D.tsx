'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
  uniform float uTime;
  uniform float uDistortion;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying float vNoise;

  // Simplex 3D noise helper
  vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

  float snoise(vec3 v){
    const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
    const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy) );
    vec3 x0 = v - i + dot(i, C.xxx) ;

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min( g.xyz, l.zxy );
    vec3 i2 = max( g.xyz, l.zxy );

    vec3 x1 = x0 - i1 + 1.0 * C.xxx;
    vec3 x2 = x0 - i2 + 2.0 * C.xxx;
    vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;

    i = mod(i, 289.0 );
    vec4 p = permute( permute( permute(
               i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
             + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
             + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

    float n_ = 0.142857142857;
    vec3  ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z);

    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_ );

    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4( x.xy, y.xy );
    vec4 b1 = vec4( x.zw, y.zw );

    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

    vec3 p0 = vec3(a0.xy,h.x);
    vec3 p1 = vec3(a0.zw,h.y);
    vec3 p2 = vec3(a1.xy,h.z);
    vec3 p3 = vec3(a1.zw,h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                                  dot(p2,x2), dot(p3,x3) ) );
  }

  void main() {
    vNormal = normal;
    vPosition = position;
    
    // Perlin noise displacement
    float noise = snoise(position * 1.8 + vec3(uTime * 0.35));
    vNoise = noise;
    
    vec3 newPosition = position + normal * (noise * uDistortion);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying float vNoise;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    
    // Fresnel rim intensity calculation
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.5);
    
    // Warm -> Cool bioluminescent color palette
    vec3 colorTeal = vec3(0.176, 0.831, 0.749);  // #2DD4BF
    vec3 colorCrimson = vec3(1.0, 0.302, 0.369); // #FF4D5E
    vec3 colorViolet = vec3(0.545, 0.361, 0.965); // #8B5CF6
    vec3 colorAmber = vec3(0.961, 0.62, 0.043);  // #F59E0B

    // Gradient mix driven by position & noise
    float mixFactor = sin(vPosition.y * 2.0 + uTime * 0.5) * 0.5 + 0.5;
    vec3 baseColor = mix(colorTeal, colorViolet, mixFactor);
    baseColor = mix(baseColor, colorCrimson, vNoise * 0.5 + 0.3);
    
    vec3 finalColor = baseColor + fresnel * colorTeal * 1.5;
    
    // Smooth translucent alpha edge
    float alpha = smoothstep(0.0, 0.6, fresnel + 0.5);

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

function AnimatedOrb() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const materialRef = useRef<THREE.ShaderMaterial>(null!);

  const uniforms = useRef({
    uTime: { value: 0 },
    uDistortion: { value: 0.28 },
  });

  useFrame((state, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.15;
      meshRef.current.rotation.x += delta * 0.08;
    }
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.8, 64]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms.current}
        transparent
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export default function NovaOrb3D({ className = "" }: { className?: string }) {
  const [hasError, setHasError] = useState(false);
  const [isLowPower, setIsLowPower] = useState(false);

  useEffect(() => {
    // Check reduced motion or low-power preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    if (prefersReducedMotion || isMobile) {
      setIsLowPower(true);
    }
  }, []);

  if (hasError || isLowPower) {
    return <CssNovaOrbFallback className={className} />;
  }

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 via-purple-500/20 to-amber-500/20 blur-3xl rounded-full scale-125 opacity-50 pointer-events-none" />
      
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        onError={() => setHasError(true)}
        className="w-full h-full"
      >
        <ambientLight intensity={0.5} />
        <AnimatedOrb />
      </Canvas>
    </div>
  );
}

export function CssNovaOrbFallback({ className = "" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="css-orb">
        <div className="css-orb-blob css-orb-blob-1" />
        <div className="css-orb-blob css-orb-blob-2" />
        <div className="css-orb-blob css-orb-blob-3" />
      </div>
      {/* Core glowing center */}
      <div className="absolute w-32 h-32 rounded-full bg-gradient-to-tr from-[#2DD4BF] via-[#8B5CF6] to-[#FF4D5E] blur-lg opacity-80 animate-pulse" />
    </div>
  );
}
