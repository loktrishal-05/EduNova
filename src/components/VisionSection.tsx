'use client';

import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function VisionSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToWorldSelector = () => {
    document.getElementById('world-selector')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-32 px-6 md:px-12 bg-[#08080B] border-t border-white/05 overflow-hidden">
      {/* Ambient Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-[#2DD4BF]/15 via-[#8B5CF6]/15 to-[#F59E0B]/15 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
        <span className="eyebrow text-[#2DD4BF]">CHAPTER 10 — OUR VISION</span>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-white leading-[1.08]">
          Every child is born a natural scientist. <br />
          EduNova gives them the <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] via-[#8B5CF6] to-[#F59E0B]">universe</span> to test it.
        </h2>

        <p className="font-body text-base sm:text-lg text-[#9E9EA9] max-w-2xl mx-auto leading-relaxed">
          No rote memorization. No dry lectures. Just pure, story-driven wonder backed by adaptive intelligence that respects every child&apos;s unique pace.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={scrollToWorldSelector}
            className="px-8 py-4 rounded-full bg-white text-black font-body text-sm font-semibold tracking-tight shadow-2xl hover:bg-neutral-100 transition-all duration-300 active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            <span>Start Exploring Free</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </button>

          <button
            onClick={scrollToTop}
            className="px-6 py-4 rounded-full bg-white/05 hover:bg-white/10 text-white font-mono text-xs border border-white/10 transition-all cursor-pointer"
          >
            Back to Top
          </button>
        </div>
      </div>
    </section>
  );
}
