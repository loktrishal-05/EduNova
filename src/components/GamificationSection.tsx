'use client';

import React, { useState } from 'react';
import { Award, Coins, MapPin, ShieldCheck, Sparkles, Trophy, Star, CheckCircle, Unlock } from 'lucide-react';
import { useNovaStore } from '@/store/useNovaStore';

interface BadgeItem {
  id: string;
  name: string;
  world: string;
  iconColor: string;
  description: string;
  unlocked: boolean;
}

const badgeCollection: BadgeItem[] = [
  {
    id: 'b1',
    name: 'Micro-Cell Explorer',
    world: 'PULSE',
    iconColor: '#2DD4BF',
    description: 'Completed digestive system journey and identified gastric pit enzymes.',
    unlocked: true,
  },
  {
    id: 'b2',
    name: 'Reaction Synthesizer',
    world: 'FLUX',
    iconColor: '#8B5CF6',
    description: 'Mastered acid-base pH indicator titration without hazardous spill.',
    unlocked: true,
  },
  {
    id: 'b3',
    name: 'Kinetic City Pioneer',
    world: 'MOTION',
    iconColor: '#F59E0B',
    description: 'Calculated optimal basketball trajectory vectors clear of defenders.',
    unlocked: true,
  },
  {
    id: 'b4',
    name: 'Immune Defender',
    world: 'PULSE',
    iconColor: '#2DD4BF',
    description: 'Synthesized T-cell antibodies to protect capillary networks.',
    unlocked: false,
  },
  {
    id: 'b5',
    name: 'Sublimation Master',
    world: 'FLUX',
    iconColor: '#8B5CF6',
    description: 'Observed solid dry ice phase shift directly into atmospheric gas.',
    unlocked: false,
  },
  {
    id: 'b6',
    name: 'Electromagnetic Architect',
    world: 'MOTION',
    iconColor: '#F59E0B',
    description: 'Built a closed copper induction loop circuit powering city streetlamps.',
    unlocked: false,
  },
];

export default function GamificationSection() {
  const { studentStats } = useNovaStore();
  const [activeTab, setActiveTab] = useState<'badges' | 'maps' | 'certificates'>('badges');

  return (
    <section id="gamification-rewards" className="relative py-28 px-6 md:px-12 bg-[#08080B] border-t border-white/05 overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-[#F59E0B]/10 via-[#2DD4BF]/10 to-transparent blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="eyebrow text-[#F59E0B]">CHAPTER 08 — PROGRESSION & REWARDS</span>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-white mt-3">
              Earn Badges, Unlock Maps, & <br />
              <span className="italic text-[#F59E0B]">Master Milestones</span>
            </h2>
          </div>

          {/* Student Live Wallet Header */}
          <div className="flex items-center gap-4 glass-card p-4 rounded-2xl border border-white/10">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-[#F59E0B] fill-[#F59E0B]" />
              <div className="font-mono">
                <span className="text-xs text-[#9E9EA9] block">POINTS</span>
                <span className="text-base font-semibold text-white">{studentStats.points}</span>
              </div>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div className="flex items-center gap-2">
              <Coins className="w-5 h-5 text-[#2DD4BF]" />
              <div className="font-mono">
                <span className="text-xs text-[#9E9EA9] block">NOVA COINS</span>
                <span className="text-base font-semibold text-white">{studentStats.coins}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Showcase Tabs */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 border-b border-white/08 pb-4">
            <button
              onClick={() => setActiveTab('badges')}
              className={`px-5 py-2.5 rounded-full font-mono text-xs transition-all cursor-pointer ${
                activeTab === 'badges'
                  ? 'bg-white text-black font-semibold'
                  : 'bg-white/05 text-[#9E9EA9] hover:bg-white/10 hover:text-white'
              }`}
            >
              Unlocked Badges ({badgeCollection.filter((b) => b.unlocked).length}/{badgeCollection.length})
            </button>

            <button
              onClick={() => setActiveTab('maps')}
              className={`px-5 py-2.5 rounded-full font-mono text-xs transition-all cursor-pointer ${
                activeTab === 'maps'
                  ? 'bg-white text-black font-semibold'
                  : 'bg-white/05 text-[#9E9EA9] hover:bg-white/10 hover:text-white'
              }`}
            >
              System Maps & Skins
            </button>

            <button
              onClick={() => setActiveTab('certificates')}
              className={`px-5 py-2.5 rounded-full font-mono text-xs transition-all cursor-pointer ${
                activeTab === 'certificates'
                  ? 'bg-white text-black font-semibold'
                  : 'bg-white/05 text-[#9E9EA9] hover:bg-white/10 hover:text-white'
              }`}
            >
              Milestone Certificates (2)
            </button>
          </div>

          {/* Badges Grid */}
          {activeTab === 'badges' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {badgeCollection.map((badge) => (
                <div
                  key={badge.id}
                  className={`glass-card p-6 rounded-2xl border transition-all duration-300 ${
                    badge.unlocked ? 'border-white/15 bg-white/03' : 'border-white/05 opacity-60'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center border border-white/10"
                      style={{ backgroundColor: `${badge.iconColor}20` }}
                    >
                      <Award className="w-6 h-6" style={{ color: badge.iconColor }} />
                    </div>
                    {badge.unlocked ? (
                      <span className="px-2.5 py-1 rounded-full bg-[#2DD4BF]/10 border border-[#2DD4BF]/30 font-mono text-[10px] text-[#2DD4BF] flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        <span>UNLOCKED</span>
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full bg-white/05 border border-white/10 font-mono text-[10px] text-[#9E9EA9] flex items-center gap-1">
                        <Unlock className="w-3 h-3" />
                        <span>IN PROGRESS</span>
                      </span>
                    )}
                  </div>

                  <div className="mt-4 space-y-1">
                    <span className="font-mono text-[10px] text-[#5C5C68]">{badge.world} ACCREDITED</span>
                    <h4 className="font-display text-lg font-normal text-white">{badge.name}</h4>
                    <p className="font-body text-xs text-[#9E9EA9] leading-relaxed pt-1">
                      {badge.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Maps Tab */}
          {activeTab === 'maps' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
                <div className="aspect-video w-full rounded-xl bg-[#2DD4BF]/10 border border-[#2DD4BF]/30 flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-[#2DD4BF]" />
                </div>
                <div>
                  <h4 className="font-display text-lg text-white">Full Human Circulatory Atlas</h4>
                  <p className="font-body text-xs text-[#9E9EA9] mt-1">Unlocked after completing PULSE Chapter 3.</p>
                </div>
              </div>

              <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
                <div className="aspect-video w-full rounded-xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-[#8B5CF6]" />
                </div>
                <div>
                  <h4 className="font-display text-lg text-white">Periodic Table Quantum Map</h4>
                  <p className="font-body text-xs text-[#9E9EA9] mt-1">Unlocked after FLUX Lab Titration Masterclass.</p>
                </div>
              </div>

              <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
                <div className="aspect-video w-full rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-[#F59E0B]" />
                </div>
                <div>
                  <h4 className="font-display text-lg text-white">Science City Power Grid Blueprint</h4>
                  <p className="font-body text-xs text-[#9E9EA9] mt-1">Unlocked after MOTION Circuit Challenge.</p>
                </div>
              </div>
            </div>
          )}

          {/* Certificates Tab */}
          {activeTab === 'certificates' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card p-6 rounded-2xl border border-[#2DD4BF]/30 space-y-4">
                <div className="p-4 rounded-xl bg-[#0D0D12] border border-white/10 space-y-2">
                  <span className="font-mono text-[10px] text-[#2DD4BF]">CERTIFICATE OF MASTERY</span>
                  <h4 className="font-display text-xl text-white">Cellular Biology & Human Physiology</h4>
                  <p className="font-mono text-xs text-[#9E9EA9]">Issued by EduNova Academic Board • ID #EDN-2026-881</p>
                </div>
              </div>

              <div className="glass-card p-6 rounded-2xl border border-[#8B5CF6]/30 space-y-4">
                <div className="p-4 rounded-xl bg-[#0D0D12] border border-white/10 space-y-2">
                  <span className="font-mono text-[10px] text-[#8B5CF6]">CERTIFICATE OF MASTERY</span>
                  <h4 className="font-display text-xl text-white">Chemical Reactions & Lab Safety</h4>
                  <p className="font-mono text-xs text-[#9E9EA9]">Issued by EduNova Academic Board • ID #EDN-2026-942</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
