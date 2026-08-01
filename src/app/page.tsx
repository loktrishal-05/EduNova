'use client';

import React from 'react';
import SmoothScroll from '@/components/SmoothScroll';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ExplainerSection from '@/components/ExplainerSection';
import WorldSelectorSection from '@/components/WorldSelectorSection';
import PulseChapterSection from '@/components/PulseChapterSection';
import FluxChapterSection from '@/components/FluxChapterSection';
import MotionChapterSection from '@/components/MotionChapterSection';
import BioGameQuestSection from '@/components/BioGameQuestSection';
import ChemGameQuestSection from '@/components/ChemGameQuestSection';
import PhyGameQuestSection from '@/components/PhyGameQuestSection';
import SubjectVideoBrowserSection from '@/components/SubjectVideoBrowserSection';
import NovaEngineSection from '@/components/NovaEngineSection';
import GamificationSection from '@/components/GamificationSection';
import DashboardPreviewSection from '@/components/DashboardPreviewSection';
import VisionSection from '@/components/VisionSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#08080B] text-[#F3F4F8] selection:bg-[#2DD4BF] selection:text-black">
        {/* Floating Navigation Bar */}
        <Navbar />

        <main className="relative">
          {/* Chapter 1: Hero */}
          <HeroSection />

          {/* Chapter 2: Film Explainer */}
          <ExplainerSection />

          {/* Chapter 3: World Selector */}
          <WorldSelectorSection />

          {/* Chapter 4: PULSE (Biology Narrative & Interactive Demo) */}
          <PulseChapterSection />

          {/* Chapter 5: FLUX (Chemistry Virtual Lab Simulation) */}
          <FluxChapterSection />

          {/* Chapter 6: MOTION (Physics Everyday Science City Trajectory) */}
          <MotionChapterSection />

          {/* Bio Quest Video Game Hub (5-Level Biology Quest) */}
          <BioGameQuestSection />

          {/* Chem Quest Video Game Hub (5-Level Chemistry Quest) */}
          <ChemGameQuestSection />

          {/* Physics Quest Video Game Hub (4-Level Physics Quest) */}
          <PhyGameQuestSection />

          {/* Subject Video Curriculum Browser */}
          <SubjectVideoBrowserSection />

          {/* Chapter 7: The Nova Engine (Adaptive AI Telemetry & Tutor Widget) */}
          <NovaEngineSection />

          {/* Chapter 8: Gamification & Rewards Showcase */}
          <GamificationSection />

          {/* Chapter 9: Adult Dashboard (Parent/Teacher View) */}
          <DashboardPreviewSection />

          {/* Chapter 10: Vision & Closing Statement */}
          <VisionSection />
        </main>

        {/* Chapter 11: Footer */}
        <Footer />
      </div>
    </SmoothScroll>
  );
}
