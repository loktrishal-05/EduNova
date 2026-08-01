'use client';

import React, { useState, useRef } from 'react';
import { Activity, Beaker, Zap, Play, Pause, Volume2, VolumeX, BookOpen, CheckCircle, Download, Sparkles, Clock, Layers } from 'lucide-react';

interface VideoModule {
  id: string;
  title: string;
  duration: string;
  videoSrc: string;
  posterSrc: string;
  description: string;
  takeaways: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  author: string;
}

interface SubjectCategory {
  id: 'pulse' | 'flux' | 'motion';
  name: string;
  subjectTitle: string;
  accent: string;
  accentBg: string;
  accentBorder: string;
  tagline: string;
  modules: VideoModule[];
}

const subjectCatalog: SubjectCategory[] = [
  {
    id: 'pulse',
    name: 'PULSE (Biology)',
    subjectTitle: 'Human Physiology & Micro-Cellular Biology',
    accent: '#2DD4BF',
    accentBg: 'bg-[#2DD4BF]/10',
    accentBorder: 'border-[#2DD4BF]/40',
    tagline: 'Journey into microscopic bloodstreams, neural synapses, and immune defense cells.',
    modules: [
      {
        id: 'bio-1',
        title: 'Digestive System & Pepsin Enzyme Breakdown',
        duration: '3 min 30 sec',
        videoSrc: '/media/video/b1-digestive.mp4',
        posterSrc: '/media/image/pulse-poster.jpg',
        description: 'Explore mechanical chewing in the mouth, muscle wave peristalsis down the esophagus, and chemical acid breakdown in the stomach into small intestine nutrient absorption.',
        takeaways: [
          'Teeth and saliva initiate mechanical and chemical breakdown.',
          'Stomach acid (pH 1.5-2.0) converts chewed food into a soupy liquid.',
          'Small intestine absorbs digested nutrients directly into circulation.',
        ],
        difficulty: 'Intermediate',
        author: 'Dr. Evelyn Vance • Bio-Cell Lead',
      },
      {
        id: 'bio-2',
        title: 'Nervous System Signals & Reflex Action Arc',
        duration: '3 min 00 sec',
        videoSrc: '/media/video/b2-nervous.mp4',
        posterSrc: '/media/image/pulse-poster.jpg',
        description: 'Trace 120 m/s electrical nerve signals traveling from the brain down spinal highways to muscles, and observe automatic reflex protective responses.',
        takeaways: [
          'Nerve impulses travel as tiny electrical messages along neural pathways.',
          'The brain acts as command central transmitting movement commands.',
          'Reflex arcs trigger immediate automatic responses during danger.',
        ],
        difficulty: 'Advanced',
        author: 'Prof. Aris Thorne • Neuro-Explorer',
      },
    ],
  },
  {
    id: 'flux',
    name: 'FLUX (Chemistry)',
    subjectTitle: 'Virtual Reaction Kinetics & Lab Science',
    accent: '#8B5CF6',
    accentBg: 'bg-[#8B5CF6]/10',
    accentBorder: 'border-[#8B5CF6]/40',
    tagline: 'Observe safe molecular synthesis, acid-base pH color transitions, and gas evolution.',
    modules: [
      {
        id: 'chem-1',
        title: 'Virtual Lab Tools & Pre-Experiment Safety Mastery',
        duration: '3 min 15 sec',
        videoSrc: '/media/video/c1-labtools.mp4',
        posterSrc: '/media/image/flux-poster.jpg',
        description: 'Meet the five core lab companions: beakers, test tubes, Bunsen burners, pH strips, and safety goggles. Learn safety protocols before executing reactions.',
        takeaways: [
          'Safety goggles shield eyes from unexpected splashes and thermal heat.',
          'pH strips identify acidity and basicity in liquid solutions.',
          'Always complete pre-experiment safety checks before operating burners.',
        ],
        difficulty: 'Beginner',
        author: 'Dr. Clara Sterling • Reactive Chemistry',
      },
      {
        id: 'chem-2',
        title: 'Acids, Bases & pH Indicator Color Shift Transitions',
        duration: '3 min 30 sec',
        videoSrc: '/media/video/c2-acidbase.mp4',
        posterSrc: '/media/image/flux-poster.jpg',
        description: 'Discover chemical properties distinguishing acidic from basic liquids using pH indicators, comparing household lemon juice (acid) and soap (base).',
        takeaways: [
          'Acids and bases describe fundamental chemical properties of liquids.',
          'Chemical indicators undergo visual color shifts to reveal pH levels.',
          'Lemon juice is a household acid; soap represents an everyday base.',
        ],
        difficulty: 'Intermediate',
        author: 'Dr. Clara Sterling • Reactive Chemistry',
      },
    ],
  },
  {
    id: 'motion',
    name: 'MOTION (Physics)',
    subjectTitle: 'Science City Kinetics, Gravity & Vectors',
    accent: '#F59E0B',
    accentBg: 'bg-[#F59E0B]/10',
    accentBorder: 'border-[#F59E0B]/40',
    tagline: 'Decode fluid dynamics, mechanical friction, and parabolic projectile trajectories.',
    modules: [
      {
        id: 'phys-1',
        title: 'Fluid Dynamics & Morning Circuit Lighting',
        duration: '3 min 30 sec',
        videoSrc: '/media/video/p1-morning.mp4',
        posterSrc: '/media/image/motion-poster.jpg',
        description: 'Understand water pressure flowing from high to low pressure in pipes, closed electrical circuits powering light bulbs, and continuous charge flow.',
        takeaways: [
          'Water pressure pushes fluids toward lower-pressure spout openings.',
          'Closing an electrical circuit permits continuous charge movement.',
          'Electric current consists of tiny charges moving continuously through wire.',
        ],
        difficulty: 'Intermediate',
        author: 'Capt. Marcus Vance • Kinetic Physics',
      },
      {
        id: 'phys-2',
        title: 'Kinematics Speed & Bicycle Braking Friction',
        duration: '3 min 30 sec',
        videoSrc: '/media/video/p2-commute.mp4',
        posterSrc: '/media/image/motion-poster.jpg',
        description: 'Analyze distance covered per unit of time, friction as an opposing contact force, and how mechanical bicycle brakes apply friction to wheels.',
        takeaways: [
          'Speed measures distance traveled over a specific amount of time.',
          'Friction is a contact force opposing relative surface motion.',
          'Mechanical brakes press pads against rims to convert motion into stopping power.',
        ],
        difficulty: 'Beginner',
        author: 'Capt. Marcus Vance • Kinetic Physics',
      },
    ],
  },
];

export default function SubjectVideoBrowserSection() {
  const [activeSubjectId, setActiveSubjectId] = useState<'pulse' | 'flux' | 'motion'>('pulse');
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeSubject = subjectCatalog.find((s) => s.id === activeSubjectId)!;
  const currentModule = activeSubject.modules[activeModuleIndex] || activeSubject.modules[0];

  const handleSubjectChange = (subjectId: 'pulse' | 'flux' | 'motion') => {
    setActiveSubjectId(subjectId);
    setActiveModuleIndex(0);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section id="subject-videos" className="relative py-28 px-6 md:px-12 bg-[#08080B] border-t border-white/05 overflow-hidden">
      {/* Dynamic Background Glow matching Active Subject */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[500px] blur-[150px] pointer-events-none rounded-full transition-all duration-700 opacity-20"
        style={{ backgroundColor: activeSubject.accent }}
      />

      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" style={{ color: activeSubject.accent }} />
              <span className="eyebrow" style={{ color: activeSubject.accent }}>
                SUBJECT VIDEO CURRICULUM & LECTURES
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-white mt-3">
              Explore Video Explanations & <br />
              <span className="italic font-normal" style={{ color: activeSubject.accent }}>
                Deep-Dive Descriptions
              </span>
            </h2>
          </div>

          <p className="font-body text-sm text-[#9E9EA9] max-w-md leading-relaxed">
            Select a subject domain below to watch cinematic video explanations, inspect key takeaway notes, and review step-by-step topic breakdowns.
          </p>
        </div>

        {/* Subject Navigation Bar Pill */}
        <div className="glass-pill p-2 rounded-2xl flex flex-wrap items-center justify-between gap-2 max-w-4xl mx-auto">
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => handleSubjectChange('pulse')}
              className={`flex-1 sm:flex-none px-6 py-3 rounded-xl font-body text-xs font-semibold transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer ${
                activeSubjectId === 'pulse'
                  ? 'bg-[#2DD4BF] text-black shadow-lg shadow-[#2DD4BF]/20 scale-102 font-bold'
                  : 'bg-white/03 text-[#9E9EA9] hover:bg-white/08 hover:text-white'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>Biology (PULSE)</span>
            </button>

            <button
              onClick={() => handleSubjectChange('flux')}
              className={`flex-1 sm:flex-none px-6 py-3 rounded-xl font-body text-xs font-semibold transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer ${
                activeSubjectId === 'flux'
                  ? 'bg-[#8B5CF6] text-white shadow-lg shadow-[#8B5CF6]/20 scale-102 font-bold'
                  : 'bg-white/03 text-[#9E9EA9] hover:bg-white/08 hover:text-white'
              }`}
            >
              <Beaker className="w-4 h-4" />
              <span>Chemistry (FLUX)</span>
            </button>

            <button
              onClick={() => handleSubjectChange('motion')}
              className={`flex-1 sm:flex-none px-6 py-3 rounded-xl font-body text-xs font-semibold transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer ${
                activeSubjectId === 'motion'
                  ? 'bg-[#F59E0B] text-black shadow-lg shadow-[#F59E0B]/20 scale-102 font-bold'
                  : 'bg-white/03 text-[#9E9EA9] hover:bg-white/08 hover:text-white'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Physics (MOTION)</span>
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-2 px-4 font-mono text-xs text-[#5C5C68]">
            <Layers className="w-4 h-4 text-[#9E9EA9]" />
            <span>{activeSubject.modules.length} MODULES READY</span>
          </div>
        </div>

        {/* Video Player & Explanation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Video Stage & Player */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden glass-card border border-white/10 shadow-2xl bg-[#0D0D12] group">
              <video
                ref={videoRef}
                key={currentModule.videoSrc}
                poster={currentModule.posterSrc}
                src={currentModule.videoSrc}
                className="w-full h-full object-cover cursor-pointer"
                playsInline
                muted={isMuted}
                onClick={togglePlay}
                onEnded={() => setIsPlaying(false)}
              />

              {/* Play Overlay */}
              {!isPlaying && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col items-center justify-center gap-4 transition-opacity duration-300 pointer-events-none">
                  <button
                    onClick={togglePlay}
                    className="w-18 h-18 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-2xl cursor-pointer pointer-events-auto"
                  >
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-black"
                      style={{ backgroundColor: activeSubject.accent }}
                    >
                      <Play className="w-5 h-5 fill-black ml-0.5" />
                    </div>
                  </button>
                  <span className="font-mono text-xs text-white/90">Click to Play Video Explanation</span>
                </div>
              )}

              {/* Custom Player Controls */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white ml-0.5" />}
                  </button>
                  <span className="font-mono text-xs text-[#9E9EA9] flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {currentModule.duration}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={toggleMute}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-white" />}
                  </button>

                  <span
                    className="px-2.5 py-1 rounded-full font-mono text-[10px] uppercase border font-semibold"
                    style={{
                      borderColor: `${activeSubject.accent}40`,
                      color: activeSubject.accent,
                      backgroundColor: `${activeSubject.accent}15`,
                    }}
                  >
                    {currentModule.difficulty}
                  </span>
                </div>
              </div>
            </div>

            {/* Video Modules Playlist */}
            <div className="space-y-3">
              <span className="eyebrow text-[#5C5C68] block">SELECT TOPIC VIDEO</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeSubject.modules.map((mod, idx) => (
                  <button
                    key={mod.id}
                    onClick={() => {
                      setActiveModuleIndex(idx);
                      setIsPlaying(false);
                    }}
                    className={`p-4 rounded-xl text-left border transition-all duration-300 cursor-pointer flex items-start justify-between space-x-3 ${
                      activeModuleIndex === idx
                        ? 'bg-white/08 text-white border-white/30 shadow-lg'
                        : 'bg-white/02 text-[#9E9EA9] border-white/05 hover:bg-white/05 hover:text-white'
                    }`}
                  >
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] block" style={{ color: activeSubject.accent }}>
                        LESSON 0{idx + 1} • {mod.duration}
                      </span>
                      <h4 className="font-display text-sm font-medium text-white leading-snug">{mod.title}</h4>
                    </div>
                    <Play className={`w-4 h-4 shrink-0 mt-1 ${activeModuleIndex === idx ? 'text-white' : 'text-[#5C5C68]'}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Topic Description & Takeaways */}
          <div className="lg:col-span-5 glass-card rounded-2xl p-8 border border-white/10 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/08 pb-4">
                <span className="font-mono text-xs uppercase tracking-wider text-[#9E9EA9]">
                  {activeSubject.subjectTitle}
                </span>
                <span className="font-mono text-xs text-[#2DD4BF]">AUDIO NARRATION INCLUDED</span>
              </div>

              <div>
                <span className="font-mono text-xs block mb-1" style={{ color: activeSubject.accent }}>
                  {currentModule.author}
                </span>
                <h3 className="font-display text-2xl text-white font-normal leading-tight">
                  {currentModule.title}
                </h3>
              </div>

              {/* Rich Description */}
              <div className="space-y-2">
                <span className="eyebrow text-white/70 block">TOPIC OVERVIEW & EXPLANATION</span>
                <p className="font-body text-xs sm:text-sm text-[#9E9EA9] leading-relaxed">
                  {currentModule.description}
                </p>
              </div>

              {/* Key Takeaways Checklist */}
              <div className="space-y-3 p-4 rounded-xl bg-[#0D0D12] border border-white/08">
                <span className="eyebrow text-white/70 block">KEY LEARNING TAKEAWAYS</span>
                <ul className="space-y-2.5">
                  {currentModule.takeaways.map((takeaway, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 font-body text-xs text-white/90">
                      <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: activeSubject.accent }} />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-white/08 flex items-center justify-between font-mono text-xs">
              <button className="text-[#9E9EA9] hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer">
                <BookOpen className="w-3.5 h-3.5 text-[#2DD4BF]" />
                <span>View Study Guide</span>
              </button>

              <button className="px-4 py-2 rounded-full bg-white/05 hover:bg-white/10 text-white border border-white/10 flex items-center gap-1.5 cursor-pointer transition-all">
                <Download className="w-3.5 h-3.5 text-white/70" />
                <span>Download Notes</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
