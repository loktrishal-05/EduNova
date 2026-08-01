'use client';

import React from 'react';
import { ArrowUpRight, Activity, Beaker, Zap } from 'lucide-react';
import { useNovaStore, WorldType } from '@/store/useNovaStore';

interface WorldCardData {
  id: WorldType;
  title: string;
  subject: string;
  eyebrow: string;
  accent: string;
  accentBg: string;
  accentBorder: string;
  glowClass: string;
  icon: React.ReactNode;
  tagline: string;
  description: string;
  poster: string;
  targetId: string;
  stats: string;
}

const worldsData: WorldCardData[] = [
  {
    id: 'pulse',
    title: 'PULSE',
    subject: 'Biology',
    eyebrow: 'WORLD 01 // HUMAN ANATOMY & CELLULAR LIFE',
    accent: '#2DD4BF',
    accentBg: 'bg-[#2DD4BF]/10',
    accentBorder: 'border-[#2DD4BF]/30 hover:border-[#2DD4BF]',
    glowClass: 'from-[#2DD4BF]/25 to-[#FF4D5E]/15',
    icon: <Activity className="w-6 h-6 text-[#2DD4BF]" />,
    tagline: 'Become a micro-cell explorer inside the human body.',
    description: 'Journey from the mouth through the digestive system, then expand into nervous, circulatory, and immune defense networks.',
    poster: '/media/image/world-card-pulse.jpg',
    targetId: 'pulse-chapter',
    stats: '6 Body Systems • 42 Micro-Missions',
  },
  {
    id: 'flux',
    title: 'FLUX',
    subject: 'Chemistry',
    eyebrow: 'WORLD 02 // MOLECULAR INTERACTIONS & LAB',
    accent: '#8B5CF6',
    accentBg: 'bg-[#8B5CF6]/10',
    accentBorder: 'border-[#8B5CF6]/30 hover:border-[#8B5CF6]',
    glowClass: 'from-[#8B5CF6]/25 to-[#22D3EE]/15',
    icon: <Beaker className="w-6 h-6 text-[#8B5CF6]" />,
    tagline: 'A safe virtual laboratory for explosive curiosity.',
    description: 'Master equipment, measure pH shifts, observe sublimation, and synthesize crystals without physical hazard.',
    poster: '/media/image/world-card-flux.jpg',
    targetId: 'flux-chapter',
    stats: '24 Safe Experiments • 18 Lab Tools',
  },
  {
    id: 'motion',
    title: 'MOTION',
    subject: 'Physics',
    eyebrow: 'WORLD 03 // SCIENCE CITY & KINETICS',
    accent: '#F59E0B',
    accentBg: 'bg-[#F59E0B]/10',
    accentBorder: 'border-[#F59E0B]/30 hover:border-[#F59E0B]',
    glowClass: 'from-[#F59E0B]/25 to-[#3B82F6]/15',
    icon: <Zap className="w-6 h-6 text-[#F59E0B]" />,
    tagline: 'Decode the invisible physics governing everyday life.',
    description: 'Investigate friction on skateboards, light reflection, sound waves, and electrical grid circuits in a living science city.',
    poster: '/media/image/world-card-motion.jpg',
    targetId: 'motion-chapter',
    stats: '15 City Zones • 30 Kinetic Challenges',
  },
];

export default function WorldSelectorSection() {
  const { setActiveWorld } = useNovaStore();

  const handleSelectWorld = (worldId: WorldType, targetId: string) => {
    setActiveWorld(worldId);
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="world-selector" className="relative py-28 px-6 md:px-12 bg-[#08080B] overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Asymmetric Editorial Intro Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <span className="eyebrow text-[#9E9EA9]">CHAPTER 03 — CHOOSE YOUR DOMAIN</span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-white leading-[1.08] mt-3">
              Three interactive realms. <br />
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-300 to-neutral-500">
                Infinite discovery.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4 font-body text-sm text-[#9E9EA9] leading-relaxed border-l border-white/10 pl-6">
            Each realm features dedicated interactive simulations, storytelling chapters, and real-time adaptive guidance from Nova.
          </div>
        </div>

        {/* Asymmetric World Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {worldsData.map((world) => (
            <div
              key={world.id}
              onClick={() => handleSelectWorld(world.id, world.targetId)}
              className={`group relative rounded-2xl glass-card p-8 border ${world.accentBorder} transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between cursor-pointer min-h-[460px] overflow-hidden`}
            >
              {/* Optional Poster Image Overlay with Dark Gradient Scrim */}
              <div
                className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                style={{ backgroundImage: `url(${world.poster})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080B] via-[#08080B]/80 to-[#08080B]/40 pointer-events-none" />

              {/* World Specific Accent Glow */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${world.glowClass} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
              />

              {/* Header Info */}
              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-xl ${world.accentBg} border border-white/05 backdrop-blur-md`}>
                    {world.icon}
                  </div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#9E9EA9]">
                    {world.subject}
                  </span>
                </div>

                <div>
                  <span className="font-mono text-[10px] tracking-wider uppercase text-[#5C5C68]">
                    {world.eyebrow}
                  </span>
                  <h3
                    className="font-display text-3xl font-normal text-white mt-1 group-hover:scale-105 transition-transform duration-300 origin-left"
                    style={{ color: world.accent }}
                  >
                    {world.title}
                  </h3>
                </div>

                <p className="font-display text-lg text-white/90 leading-snug font-light">
                  &ldquo;{world.tagline}&rdquo;
                </p>

                <p className="font-body text-xs text-[#9E9EA9] leading-relaxed">
                  {world.description}
                </p>
              </div>

              {/* Footer Meta */}
              <div className="relative z-10 pt-6 border-t border-white/08 flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#5C5C68]">
                  {world.stats}
                </span>

                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center border border-white/10 group-hover:border-white/30 transition-colors"
                  style={{ backgroundColor: `${world.accent}15` }}
                >
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: world.accent }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
