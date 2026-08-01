'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Heart, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative py-16 px-6 md:px-12 bg-[#050508] border-t border-white/08 text-[#9E9EA9]">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#2DD4BF] via-[#8B5CF6] to-[#F59E0B] p-[1px]">
                <div className="w-full h-full bg-[#08080B] rounded-full flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF]" />
                </div>
              </div>
              <span className="font-display font-semibold text-lg text-white">
                Edu<span className="italic font-normal text-[#2DD4BF]">Nova</span>
              </span>
            </Link>

            <p className="font-body text-xs text-[#9E9EA9] max-w-sm leading-relaxed">
              EduNova is a premium AI-driven science education platform for children ages 8–15. Designed with cinematic rigor across Biology, Chemistry, and Physics.
            </p>

            <div className="flex items-center gap-2 font-mono text-[11px] text-[#2DD4BF]">
              <ShieldCheck className="w-4 h-4" />
              <span>COPPA & FERPA CHILD SAFE APPROVED</span>
            </div>
          </div>

          {/* Quick World Links */}
          <div className="md:col-span-3 space-y-3 font-mono text-xs">
            <span className="text-white uppercase tracking-wider block font-semibold">EXPLORE WORLDS</span>
            <ul className="space-y-2">
              <li>
                <a href="#pulse-chapter" className="hover:text-[#2DD4BF] transition-colors">
                  PULSE — Human Anatomy & Cells
                </a>
              </li>
              <li>
                <a href="#flux-chapter" className="hover:text-[#8B5CF6] transition-colors">
                  FLUX — Chemistry Virtual Lab
                </a>
              </li>
              <li>
                <a href="#motion-chapter" className="hover:text-[#F59E0B] transition-colors">
                  MOTION — Physics Science City
                </a>
              </li>
              <li>
                <a href="#nova-engine" className="hover:text-white transition-colors">
                  The Nova Engine (AI Tutor)
                </a>
              </li>
            </ul>
          </div>

          {/* Parent & School Links */}
          <div className="md:col-span-4 space-y-3 font-mono text-xs">
            <span className="text-white uppercase tracking-wider block font-semibold">FOR PARENTS & SCHOOLS</span>
            <ul className="space-y-2">
              <li>
                <a href="#adult-dashboard" className="hover:text-white transition-colors">
                  Parent Progress Dashboard
                </a>
              </li>
              <li>
                <a href="#gamification-rewards" className="hover:text-white transition-colors">
                  Reward Badges & Certificates
                </a>
              </li>
              <li>
                <span className="text-[#5C5C68]">School District Licensing (Contact)</span>
              </li>
              <li>
                <span className="text-[#5C5C68]">Privacy & Safety Pledge</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-white/05 flex flex-col sm:flex-row items-center justify-between font-mono text-[11px] text-[#5C5C68] gap-4">
          <span>© {new Date().getFullYear()} EDUNOVA EDUCATION INC. ALL RIGHTS RESERVED.</span>
          <div className="flex items-center gap-4">
            <span>BUILT WITH ANTIGRAVITY ENGINE 2.0</span>
            <span>•</span>
            <span className="text-white/60">STRICT NEAR-BLACK STAGE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
