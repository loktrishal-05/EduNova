'use client';

import React from 'react';
import { UserCheck, TrendingUp, Clock, CheckCircle2, AlertTriangle, Download, Shield, BookOpen } from 'lucide-react';

export default function DashboardPreviewSection() {
  return (
    <section id="adult-dashboard" className="relative py-28 px-6 md:px-12 bg-[#08080B] border-t border-white/05 overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-radial from-white/05 via-purple-500/05 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="eyebrow text-white/70">CHAPTER 09 — PARENT & TEACHER PORTAL</span>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-white mt-3">
              Complete Visibility for <br />
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-400">
                Educators & Parents
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button className="px-5 py-2.5 rounded-full bg-white/05 hover:bg-white/10 text-white font-mono text-xs border border-white/10 flex items-center gap-2 transition-all cursor-pointer">
              <Download className="w-3.5 h-3.5 text-[#2DD4BF]" />
              <span>Export PDF Progress Report</span>
            </button>
          </div>
        </div>

        {/* Believable Dashboard Interface Mockup */}
        <div className="glass-card rounded-3xl p-8 border border-white/15 shadow-2xl space-y-8 bg-[#0D0D12]">
          {/* Top Bar Student Selector */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/08 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2DD4BF] to-[#8B5CF6] p-[2px]">
                <div className="w-full h-full rounded-full bg-[#08080B] flex items-center justify-center font-display font-bold text-white">
                  AM
                </div>
              </div>
              <div>
                <h3 className="font-display text-xl text-white font-medium">Alex Morgan <span className="text-xs font-mono text-[#9E9EA9]">(Grade 6 • Age 11)</span></h3>
                <p className="font-mono text-xs text-[#2DD4BF]">ACTIVE SESSION • LAST LOGGED IN 12 MIN AGO</p>
              </div>
            </div>

            <div className="flex items-center gap-6 font-mono text-xs">
              <div>
                <span className="text-[#9E9EA9] block text-[10px]">TOTAL TIME THIS WEEK</span>
                <span className="text-white font-semibold flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#2DD4BF]" />
                  4 hrs 12 mins
                </span>
              </div>
              <div className="w-[1px] h-8 bg-white/10" />
              <div>
                <span className="text-[#9E9EA9] block text-[10px]">OVERALL ACCURACY</span>
                <span className="text-[#2DD4BF] font-semibold flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  91.4%
                </span>
              </div>
            </div>
          </div>

          {/* Core Analytics Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Subject Mastery Breakdowns */}
            <div className="lg:col-span-7 space-y-6">
              <span className="eyebrow text-white/70 block">SUBJECT CONCEPT MASTERY</span>

              <div className="space-y-4">
                {/* PULSE Biology */}
                <div className="p-4 rounded-xl bg-white/03 border border-white/08 space-y-2">
                  <div className="flex justify-between font-body text-sm">
                    <span className="text-white font-medium flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#2DD4BF]" />
                      PULSE (Biology) — Micro-Organ Systems
                    </span>
                    <span className="font-mono text-xs text-[#2DD4BF]">94% Mastery</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/05 overflow-hidden">
                    <div className="h-full bg-[#2DD4BF] w-[94%]" />
                  </div>
                  <p className="font-mono text-[11px] text-[#9E9EA9]">Strongest: Digestive & Nervous system enzymatic pathways.</p>
                </div>

                {/* FLUX Chemistry */}
                <div className="p-4 rounded-xl bg-white/03 border border-white/08 space-y-2">
                  <div className="flex justify-between font-body text-sm">
                    <span className="text-white font-medium flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
                      FLUX (Chemistry) — Virtual Lab Reactions
                    </span>
                    <span className="font-mono text-xs text-[#8B5CF6]">88% Mastery</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/05 overflow-hidden">
                    <div className="h-full bg-[#8B5CF6] w-[88%]" />
                  </div>
                  <p className="font-mono text-[11px] text-[#9E9EA9]">Strongest: Acid-base titration endpoints & gas effervescence.</p>
                </div>

                {/* MOTION Physics */}
                <div className="p-4 rounded-xl bg-white/03 border border-white/08 space-y-2">
                  <div className="flex justify-between font-body text-sm">
                    <span className="text-white font-medium flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                      MOTION (Physics) — Science City Vectors
                    </span>
                    <span className="font-mono text-xs text-[#F59E0B]">92% Mastery</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/05 overflow-hidden">
                    <div className="h-full bg-[#F59E0B] w-[92%]" />
                  </div>
                  <p className="font-mono text-[11px] text-[#9E9EA9]">Strongest: Parabolic trajectory calculations & friction coefficient.</p>
                </div>
              </div>

              {/* Nova AI Attention Recommendation Flag */}
              <div className="p-4 rounded-xl bg-[#F59E0B]/08 border border-[#F59E0B]/20 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-mono text-xs text-[#F59E0B] font-semibold block">NOVA AI ADAPTIVE FOCUS ITEM</span>
                  <p className="font-body text-xs text-white/90">
                    Alex requested 2 hints during the immune receptor recognition challenge. Nova has automatically queued a visual animation review before the next chapter.
                  </p>
                </div>
              </div>
            </div>

            {/* Quiz History & Telemetry Log */}
            <div className="lg:col-span-5 space-y-6">
              <span className="eyebrow text-white/70 block">RECENT QUIZ HISTORY & LOG</span>

              <div className="space-y-3 font-mono text-xs">
                <div className="p-3.5 rounded-xl bg-white/03 border border-white/08 flex items-center justify-between">
                  <div>
                    <span className="text-white block font-medium">Stomach Acid Pepsin Quiz</span>
                    <span className="text-[#9E9EA9] text-[10px]">Today, 14:22 • 4 questions</span>
                  </div>
                  <span className="text-[#2DD4BF] font-semibold">100% (4/4)</span>
                </div>

                <div className="p-3.5 rounded-xl bg-white/03 border border-white/08 flex items-center justify-between">
                  <div>
                    <span className="text-white block font-medium">Phenolphthalein Titration</span>
                    <span className="text-[#9E9EA9] text-[10px]">Yesterday, 16:05 • 5 questions</span>
                  </div>
                  <span className="text-[#8B5CF6] font-semibold">80% (4/5)</span>
                </div>

                <div className="p-3.5 rounded-xl bg-white/03 border border-white/08 flex items-center justify-between">
                  <div>
                    <span className="text-white block font-medium">Parabolic Basketball Vectors</span>
                    <span className="text-[#9E9EA9] text-[10px]">2 days ago • 3 questions</span>
                  </div>
                  <span className="text-[#F59E0B] font-semibold">100% (3/3)</span>
                </div>
              </div>

              {/* Parental Control & Safety Policy */}
              <div className="p-4 rounded-xl bg-white/03 border border-white/08 space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs text-white">
                  <Shield className="w-4 h-4 text-[#2DD4BF]" />
                  <span>SAFETY & PRIVACY PROTOCOL</span>
                </div>
                <p className="font-body text-xs text-[#9E9EA9]">
                  EduNova collects zero personal identifiers or advertising telemetry. Fully COPPA & FERPA compliant.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
