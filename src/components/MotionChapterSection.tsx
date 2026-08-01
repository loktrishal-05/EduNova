'use client';

import React, { useState } from 'react';
import { Zap, Play, RotateCcw, Compass, ArrowRight, Gauge } from 'lucide-react';
import { useNovaStore } from '@/store/useNovaStore';

interface ScenePhysics {
  id: string;
  sceneTitle: string;
  location: string;
  concept: string;
  formula: string;
  description: string;
  defaultVelocity: number;
  defaultAngle: number;
  defaultFriction: number;
}

const physicsScenes: ScenePhysics[] = [
  {
    id: 'commute',
    sceneTitle: 'The Morning Skateboard Commute',
    location: 'SCIENCE CITY — DOWNTOWN RAMPS',
    concept: 'Kinetic Friction & Momentum Transfer',
    formula: 'F_{friction} = \\mu \\cdot F_{normal}',
    description: 'Investigate how surface roughness (smooth asphalt vs. gravel) changes friction forces opposing a skateboard wheels momentum.',
    defaultVelocity: 14,
    defaultAngle: 35,
    defaultFriction: 0.15,
  },
  {
    id: 'playground',
    sceneTitle: 'Playground Basketball Trajectory',
    location: 'SCIENCE CITY — RECREATION PARK',
    concept: 'Parabolic Projectile Motion under Gravity',
    formula: 'y(x) = x \\tan\\theta - \\frac{g x^2}{2 v_0^2 \\cos^2\\theta}',
    description: 'Calculate the optimal launch angle theta to clear defending reach and hit the hoop backboard precisely.',
    defaultVelocity: 18,
    defaultAngle: 45,
    defaultFriction: 0.05,
  },
  {
    id: 'kitchen',
    sceneTitle: 'Induction Cooking & Circuits',
    location: 'SCIENCE CITY — MODERN KITCHEN',
    concept: 'Electromagnetic Induction & Ohm’s Law',
    formula: 'V = I \\cdot R',
    description: 'Observe how alternating magnetic flux induces eddy currents inside iron cookware to generate direct heat energy.',
    defaultVelocity: 22,
    defaultAngle: 20,
    defaultFriction: 0.35,
  },
];

export default function MotionChapterSection() {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [velocity, setVelocity] = useState(15);
  const [angle, setAngle] = useState(35);
  const [friction, setFriction] = useState(0.2);
  const { addPoints } = useNovaStore();

  const currentScene = physicsScenes[activeSceneIndex];

  // Calculate live trajectory coordinates for SVG curve
  const calculatePath = () => {
    const points: string[] = [];
    const g = 9.81;
    const rad = (angle * Math.PI) / 180;
    const vx = velocity * Math.cos(rad);
    const vy = velocity * Math.sin(rad);

    for (let t = 0; t <= 3.5; t += 0.1) {
      const x = vx * t * 12;
      const y = 180 - (vy * t - 0.5 * g * t * t - friction * t * 10) * 8;
      if (y > 220) break;
      points.push(`${t === 0 ? 'M' : 'L'} ${x + 20} ${Math.max(10, y)}`);
    }

    return points.join(' ');
  };

  const handleSceneSelect = (idx: number) => {
    setActiveSceneIndex(idx);
    const sc = physicsScenes[idx];
    setVelocity(sc.defaultVelocity);
    setAngle(sc.defaultAngle);
    setFriction(sc.defaultFriction);
    addPoints(30);
  };

  return (
    <section id="motion-chapter" className="relative py-28 px-6 md:px-12 bg-[#08080B] border-t border-white/05 overflow-hidden">
      {/* Kinetic Amber & Electric Blue Ambient Glow */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-[#F59E0B]/15 to-[#3B82F6]/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        {/* Chapter Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse" />
              <span className="eyebrow text-[#F59E0B]">WORLD 03 — PHYSICS NARRATIVE</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-white mt-3">
              MOTION: Everyday <span className="italic text-[#F59E0B]">Science City</span>
            </h2>
          </div>
          <p className="font-body text-sm text-[#9E9EA9] max-w-md leading-relaxed">
            See physics in action across everyday life. Adjust velocity, launch vectors, and friction forces in real time.
          </p>
        </div>

        {/* Interactive Physics City Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Everyday Scene Cards */}
          <div className="lg:col-span-4 glass-card rounded-2xl p-6 border border-[#F59E0B]/20 flex flex-col justify-between space-y-4">
            <div>
              <span className="font-mono text-[11px] text-[#5C5C68] uppercase tracking-wider block mb-4">
                SCIENCE CITY EVERYDAY SCENES
              </span>
              <div className="space-y-3">
                {physicsScenes.map((scene, idx) => (
                  <button
                    key={scene.id}
                    onClick={() => handleSceneSelect(idx)}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-300 border cursor-pointer flex items-center justify-between ${
                      activeSceneIndex === idx
                        ? 'bg-[#F59E0B]/15 border-[#F59E0B] text-white shadow-lg shadow-[#F59E0B]/10'
                        : 'bg-white/03 border-white/05 text-[#9E9EA9] hover:bg-white/08 hover:text-white'
                    }`}
                  >
                    <div>
                      <span className="font-mono text-[10px] text-[#3B82F6] block">{scene.location}</span>
                      <span className="font-display text-sm font-medium text-white block mt-0.5">{scene.sceneTitle}</span>
                    </div>
                    <ArrowRight className={`w-4 h-4 ${activeSceneIndex === idx ? 'text-[#F59E0B]' : 'text-[#5C5C68]'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#F59E0B]/05 border border-[#F59E0B]/15 flex items-center gap-3">
              <Zap className="w-5 h-5 text-[#F59E0B] shrink-0" />
              <div className="font-mono text-xs text-[#9E9EA9]">
                <span className="text-white block font-medium">KINETIC COMPUTATION</span>
                <span>Gravitational Const: 9.81 m/s²</span>
              </div>
            </div>
          </div>

          {/* Right Column: Trajectory Simulator Stage */}
          <div className="lg:col-span-8 glass-card rounded-2xl p-8 border border-[#F59E0B]/30 flex flex-col justify-between space-y-6 relative overflow-hidden">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 font-mono text-xs text-[#F59E0B]">
                  {currentScene.concept}
                </span>
                <span className="font-mono text-xs text-[#3B82F6] flex items-center gap-1">
                  <Gauge className="w-3.5 h-3.5" />
                  <span>VECTOR CALCULATOR</span>
                </span>
              </div>

              {/* Trajectory Canvas Box */}
              <div className="relative h-56 w-full rounded-xl bg-[#0D0D12] border border-white/10 p-4 flex flex-col justify-between overflow-hidden">
                {/* SVG Graph Grid lines */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:20px_20px]" />

                {/* Animated Trajectory SVG Curve */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <path
                    d={calculatePath()}
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                    className="animate-pulse"
                  />
                  <circle cx="20" cy="180" r="6" fill="#3B82F6" />
                </svg>

                <div className="relative z-10 flex justify-between items-start">
                  <span className="font-mono text-xs text-[#F59E0B] font-semibold">
                    {currentScene.sceneTitle}
                  </span>
                  <span className="font-mono text-[11px] text-[#5C5C68]">
                    y(x) = {velocity}m/s @ {angle}°
                  </span>
                </div>

                <div className="relative z-10 font-mono text-[11px] text-[#9E9EA9] flex justify-between items-end border-t border-white/05 pt-2">
                  <span>LAUNCH NODE (0,0)</span>
                  <span className="text-[#3B82F6]">LANDING IMPACT ZONE</span>
                </div>
              </div>

              {/* Slider Controls */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-3 rounded-lg bg-white/03 border border-white/08 space-y-2">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-[#9E9EA9]">Velocity (v₀)</span>
                    <span className="text-white font-semibold">{velocity} m/s</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="30"
                    value={velocity}
                    onChange={(e) => setVelocity(Number(e.target.value))}
                    className="w-full accent-[#F59E0B] cursor-pointer"
                  />
                </div>

                <div className="p-3 rounded-lg bg-white/03 border border-white/08 space-y-2">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-[#9E9EA9]">Launch Angle (θ)</span>
                    <span className="text-white font-semibold">{angle}°</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="80"
                    value={angle}
                    onChange={(e) => setAngle(Number(e.target.value))}
                    className="w-full accent-[#F59E0B] cursor-pointer"
                  />
                </div>

                <div className="p-3 rounded-lg bg-white/03 border border-white/08 space-y-2">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-[#9E9EA9]">Friction (μ)</span>
                    <span className="text-white font-semibold">{friction}</span>
                  </div>
                  <input
                    type="range"
                    min="0.01"
                    max="0.8"
                    step="0.05"
                    value={friction}
                    onChange={(e) => setFriction(Number(e.target.value))}
                    className="w-full accent-[#3B82F6] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Status */}
            <div className="pt-4 border-t border-white/08 flex items-center justify-between font-mono text-xs text-[#5C5C68]">
              <span>KINETIC PHYSICS SIMULATOR</span>
              <span className="text-[#F59E0B]">REAL-TIME VECTOR TRAJECTORY</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
