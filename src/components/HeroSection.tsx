'use client';

import React, { useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { ArrowDownRight, Sparkles, Play } from 'lucide-react';

// Dynamic import of 3D Nova Orb to prevent SSR hydration mismatches
const NovaOrb3D = dynamic(() => import('./NovaOrb3D'), {
  ssr: false,
  loading: () => <div className="w-[280px] h-[280px] rounded-full bg-teal-500/10 blur-xl animate-pulse" />,
});

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const orbWrapperRef = useRef<HTMLDivElement>(null);
  const magneticBtnRef = useRef<HTMLButtonElement>(null);

  // Cursor-reactive parallax with smooth damping (requestAnimationFrame)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let animId: number;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      mouseX = x * 0.04;
      mouseY = y * 0.04;
    };

    const animate = () => {
      currentX += (mouseX - currentX) * 0.05;
      currentY += (mouseY - currentY) * 0.05;

      if (orbWrapperRef.current) {
        orbWrapperRef.current.style.transform = `translate3d(${currentX * 1.5}px, ${currentY * 1.5}px, 0)`;
      }
      animId = requestAnimationFrame(animate);
    };

    const node = containerRef.current;
    if (node) {
      node.addEventListener('mousemove', handleMouseMove);
    }
    animId = requestAnimationFrame(animate);

    return () => {
      if (node) node.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  // Magnetic CTA Button subtle pull toward cursor
  const handleMagneticMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = magneticBtnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate3d(${x * 0.25}px, ${y * 0.25}px, 0)`;
  };

  const handleMagneticLeave = () => {
    const btn = magneticBtnRef.current;
    if (!btn) return;
    btn.style.transform = `translate3d(0px, 0px, 0)`;
  };

  const scrollToWorldSelector = () => {
    document.getElementById('world-selector')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToExplainer = () => {
    document.getElementById('explainer-video')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-16 px-6 md:px-12 bg-[#08080B] overflow-hidden"
    >
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial from-[#2DD4BF]/10 via-[#8B5CF6]/05 to-transparent blur-3xl pointer-events-none" />

      {/* Eyebrow Label */}
      <div className="max-w-6xl mx-auto w-full flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] animate-pulse" />
          <span className="eyebrow">ANTIGRAVITY ENGINE 2.0 — ADAPTIVE LEARNING FOR AGES 8–15</span>
        </div>
        <div className="hidden lg:flex items-center gap-3 font-mono text-[11px] text-[#5C5C68]">
          <span>WORLD BUILD 4.8</span>
          <span>•</span>
          <span className="text-[#2DD4BF]">SYSTEM NOMINAL</span>
        </div>
      </div>

      {/* Main Hero Hero Focal Grid */}
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto z-10 pt-6">
        {/* Left Column: Headlines & Quiet Copy */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-white leading-[1.08]">
            Science is not a textbook to memorize. <br className="hidden sm:inline" />
            It is a <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] via-[#8B5CF6] to-[#F59E0B]">living universe</span> to explore.
          </h1>

          <p className="font-body text-base sm:text-lg text-[#9E9EA9] max-w-xl font-normal leading-relaxed">
            Travel inside human bloodstreams in <strong className="text-[#2DD4BF] font-medium">PULSE</strong>, trigger safe chemical reactions in <strong className="text-[#8B5CF6] font-medium">FLUX</strong>, and decode everyday physics in <strong className="text-[#F59E0B] font-medium">MOTION</strong> — guided by the Nova AI tutor.
          </p>

          {/* Magnetic CTA & Secondary Video Trigger */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              ref={magneticBtnRef}
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              onClick={scrollToWorldSelector}
              className="relative px-7 py-3.5 rounded-full bg-white text-black font-body text-sm font-semibold tracking-tight shadow-xl hover:bg-neutral-100 transition-transform duration-200 active:scale-95 flex items-center gap-2 group cursor-pointer"
            >
              <span>Begin Exploration</span>
              <ArrowDownRight className="w-4 h-4 text-black transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              onClick={scrollToExplainer}
              className="px-6 py-3.5 rounded-full bg-[#121217] hover:bg-[#1A1A22] text-[#9E9EA9] hover:text-white font-body text-sm font-medium border border-white/08 hover:border-white/15 transition-all duration-300 flex items-center gap-2.5 cursor-pointer"
            >
              <div className="w-6 h-6 rounded-full bg-[#2DD4BF]/20 flex items-center justify-center">
                <Play className="w-3 h-3 text-[#2DD4BF] fill-[#2DD4BF] ml-0.5" />
              </div>
              <span>Watch Film (3 min)</span>
            </button>
          </div>
        </div>

        {/* Right Column: Hero Focal Element — Nova 3D Orb */}
        <div
          ref={orbWrapperRef}
          className="lg:col-span-5 flex items-center justify-center relative py-8 lg:py-0 transition-transform ease-out duration-700"
        >
          <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] flex items-center justify-center">
            {/* 3D Orb or CSS Fallback */}
            <NovaOrb3D className="w-full h-full" />

            {/* Quiet Floating Orbit Meta Pills */}
            <div className="absolute -top-2 -right-2 glass-pill px-3 py-1.5 rounded-full text-[11px] font-mono text-white/80 border border-white/10 flex items-center gap-2 shadow-lg">
              <Sparkles className="w-3 h-3 text-[#8B5CF6]" />
              <span>Nova AI Active</span>
            </div>

            <div className="absolute -bottom-2 -left-2 glass-pill px-3 py-1.5 rounded-full text-[11px] font-mono text-[#2DD4BF] border border-white/10 flex items-center gap-2 shadow-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] animate-ping" />
              <span>3 Worlds Live</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet Bottom Scroll Indicator */}
      <div className="max-w-6xl mx-auto w-full flex items-center justify-between pt-8 border-t border-white/05 font-mono text-xs text-[#5C5C68]">
        <span className="uppercase tracking-widest">CHAPTER 01 / 10</span>
        <button
          onClick={scrollToExplainer}
          className="hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <span>SCROLL TO FILM</span>
          <ArrowDownRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </section>
  );
}
