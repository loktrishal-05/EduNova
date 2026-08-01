'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, Compass, UserCheck, Video, Gamepad2, Zap } from 'lucide-react';
import { useNovaStore } from '@/store/useNovaStore';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { activeWorld, setActiveWorld } = useNovaStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 md:pt-6 pointer-events-none">
      <nav
        className={`max-w-6xl mx-auto px-5 py-3 rounded-full glass-pill transition-all duration-500 pointer-events-auto flex items-center justify-between ${
          scrolled ? 'shadow-2xl shadow-black/80 bg-[#0D0D12]/90 border-white/10' : 'bg-[#0D0D12]/60 border-white/05'
        }`}
        aria-label="Main Navigation"
      >
        {/* Code-built EduNova Wordmark & Emblem */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus:outline-none"
          onClick={() => setActiveWorld(null)}
        >
          <div className="relative w-7 h-7 rounded-full bg-gradient-to-br from-[#2DD4BF] via-[#8B5CF6] to-[#F59E0B] p-[1.5px] transition-transform duration-300 group-hover:scale-110">
            <div className="w-full h-full bg-[#08080B] rounded-full flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-[#2DD4BF] group-hover:animate-ping" />
            </div>
          </div>
          <span className="font-display font-semibold text-lg tracking-tight text-white group-hover:text-white/90 transition-colors">
            Edu<span className="italic font-normal text-[#2DD4BF]">Nova</span>
          </span>
        </Link>

        {/* Quiet Nav Links */}
        <div className="hidden lg:flex items-center gap-5 text-xs font-medium font-body text-[#9E9EA9]">
          <button
            onClick={() => scrollToSection('pulse-chapter')}
            className={`transition-colors hover:text-[#2DD4BF] ${
              activeWorld === 'pulse' ? 'text-[#2DD4BF] font-semibold' : ''
            }`}
          >
            PULSE <span className="text-[10px] font-mono text-white/30 ml-0.5">(Bio)</span>
          </button>
          <button
            onClick={() => scrollToSection('flux-chapter')}
            className={`transition-colors hover:text-[#8B5CF6] ${
              activeWorld === 'flux' ? 'text-[#8B5CF6] font-semibold' : ''
            }`}
          >
            FLUX <span className="text-[10px] font-mono text-white/30 ml-0.5">(Chem)</span>
          </button>
          <button
            onClick={() => scrollToSection('motion-chapter')}
            className={`transition-colors hover:text-[#F59E0B] ${
              activeWorld === 'motion' ? 'text-[#F59E0B] font-semibold' : ''
            }`}
          >
            MOTION <span className="text-[10px] font-mono text-white/30 ml-0.5">(Phys)</span>
          </button>
          <button
            onClick={() => scrollToSection('bio-quest-game')}
            className="transition-colors hover:text-white flex items-center gap-1 text-[#2DD4BF] font-semibold"
          >
            <Gamepad2 className="w-3.5 h-3.5 text-[#2DD4BF]" />
            Bio Quest
          </button>
          <button
            onClick={() => scrollToSection('phy-quest-game')}
            className="transition-colors hover:text-white flex items-center gap-1 text-[#F59E0B] font-semibold"
          >
            <Zap className="w-3.5 h-3.5 text-[#F59E0B]" />
            Physics Quest
          </button>
          <button
            onClick={() => scrollToSection('subject-videos')}
            className="transition-colors hover:text-white flex items-center gap-1"
          >
            <Video className="w-3.5 h-3.5 text-[#8B5CF6]" />
            Curriculum
          </button>
        </div>

        {/* Single Quiet CTA */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollToSection('world-selector')}
            className="relative group px-4 py-1.5 rounded-full text-xs font-medium font-body bg-white/05 hover:bg-white/10 text-white border border-white/10 transition-all duration-300 hover:border-white/20 active:scale-95 cursor-pointer"
          >
            <span className="flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[#2DD4BF] transition-transform duration-300 group-hover:rotate-45" />
              <span>Explore Worlds</span>
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
