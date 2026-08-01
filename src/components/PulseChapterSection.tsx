'use client';

import React, { useState } from 'react';
import { Activity, Heart, ShieldCheck, Cpu, ChevronRight, Award, CheckCircle2 } from 'lucide-react';
import { useNovaStore } from '@/store/useNovaStore';

interface SystemStop {
  id: string;
  name: string;
  category: string;
  functionText: string;
  microFact: string;
  challengeQuestion: string;
  options: string[];
  correctAnswer: number;
}

const pulseStops: SystemStop[] = [
  {
    id: 'stomach',
    name: 'Stomach & Gastric Pit',
    category: 'DIGESTIVE SYSTEM',
    functionText: 'Hydrochloric acid (pH 1.5–2.0) and pepsin enzymes break down complex protein chains into peptide fragments.',
    microFact: 'The stomach lining secretes protective mucus every 3 days to prevent self-digestion!',
    challengeQuestion: 'Which enzyme is responsible for cleaving proteins into shorter peptides in gastric juice?',
    options: ['Pepsin', 'Amylase', 'Lipase', 'Trypsin'],
    correctAnswer: 0,
  },
  {
    id: 'neuron',
    name: 'Synaptic Gap & Axon Node',
    category: 'NERVOUS SYSTEM',
    functionText: 'Electrical action potentials trigger neurotransmitter vesicle release across 20-nanometer synaptic clefts.',
    microFact: 'Nerve impulses can travel up to 120 meters per second (268 mph) down myelinated axons!',
    challengeQuestion: 'What carries signals across the physical synaptic gap between two neurons?',
    options: ['Neurotransmitters', 'Red blood cells', 'Platelets', 'Keratin'],
    correctAnswer: 0,
  },
  {
    id: 'alveoli',
    name: 'Pulmonary Alveolar Sacs',
    category: 'RESPIRATORY SYSTEM',
    functionText: 'Oxygen diffuses across a single-cell capillary membrane while carbon dioxide is exhaled.',
    microFact: 'If flattened out, your lungs’ 300 million alveoli would cover a full tennis court!',
    challengeQuestion: 'Through which process does oxygen cross the alveolar wall into blood capillaries?',
    options: ['Passive Diffusion', 'Active Transport', 'Osmosis', 'Phagocytosis'],
    correctAnswer: 0,
  },
  {
    id: 'tcell',
    name: 'Helper T-Cell & Lymph Node',
    category: 'IMMUNE SYSTEM',
    functionText: 'Receptors identify foreign pathogen antigens and synthesize cytokines to activate B-cell antibodies.',
    microFact: 'T-cells undergo rigorous "training" in the thymus gland before deployment into circulation.',
    challengeQuestion: 'Which specialized cell produces targeted antibodies to neutralize invading viruses?',
    options: ['B-Lymphocytes', 'Osteoblasts', 'Fibroblasts', 'Erythrocytes'],
    correctAnswer: 0,
  },
];

export default function PulseChapterSection() {
  const [activeStopIndex, setActiveStopIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnsweredCorrectly, setIsAnsweredCorrectly] = useState(false);
  const { addPoints } = useNovaStore();

  const currentStop = pulseStops[activeStopIndex];

  const handleOptionClick = (idx: number) => {
    setSelectedOption(idx);
    if (idx === currentStop.correctAnswer) {
      setIsAnsweredCorrectly(true);
      addPoints(50);
    } else {
      setIsAnsweredCorrectly(false);
    }
  };

  const handleNextStop = (nextIdx: number) => {
    setActiveStopIndex(nextIdx);
    setSelectedOption(null);
    setIsAnsweredCorrectly(false);
  };

  return (
    <section id="pulse-chapter" className="relative py-28 px-6 md:px-12 bg-[#08080B] border-t border-white/05 overflow-hidden">
      {/* Bioluminescent Teal & Pulse Crimson Ambient Background Glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-gradient-to-r from-[#2DD4BF]/15 to-[#FF4D5E]/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        {/* Chapter Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#2DD4BF] animate-pulse" />
              <span className="eyebrow text-[#2DD4BF]">WORLD 01 — BIOLOGY NARRATIVE</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-white mt-3">
              PULSE: The <span className="italic text-[#2DD4BF]">Micro-Vessel</span> Expedition
            </h2>
          </div>
          <p className="font-body text-sm text-[#9E9EA9] max-w-md leading-relaxed">
            Shrink down to cellular dimensions. Navigate organ networks, examine physiological mechanics, and solve live biology challenges.
          </p>
        </div>

        {/* Interactive Micro-Explorer Demo Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: System Stop Nav */}
          <div className="lg:col-span-4 glass-card rounded-2xl p-6 border border-[#2DD4BF]/20 flex flex-col justify-between space-y-4">
            <div>
              <span className="font-mono text-[11px] text-[#5C5C68] uppercase tracking-wider block mb-4">
                ANATOMY EXPEDITION ROUTE
              </span>
              <div className="space-y-3">
                {pulseStops.map((stop, idx) => (
                  <button
                    key={stop.id}
                    onClick={() => handleNextStop(idx)}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-300 border flex items-center justify-between cursor-pointer ${
                      activeStopIndex === idx
                        ? 'bg-[#2DD4BF]/15 border-[#2DD4BF] text-white shadow-lg shadow-[#2DD4BF]/10'
                        : 'bg-white/03 border-white/05 text-[#9E9EA9] hover:bg-white/08 hover:text-white'
                    }`}
                  >
                    <div>
                      <span className="font-mono text-[10px] text-[#2DD4BF] block">0{idx + 1} • {stop.category}</span>
                      <span className="font-display text-base font-medium text-white">{stop.name}</span>
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform ${activeStopIndex === idx ? 'translate-x-1 text-[#2DD4BF]' : 'text-[#5C5C68]'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#2DD4BF]/05 border border-[#2DD4BF]/15 flex items-center gap-3">
              <Activity className="w-5 h-5 text-[#2DD4BF] shrink-0" />
              <div className="font-mono text-xs text-[#9E9EA9]">
                <span className="text-white block font-medium">BIOMARKER MONITOR</span>
                <span>Cellular Oxygen Saturation: 99.2%</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Interactive Mission Stage */}
          <div className="lg:col-span-8 glass-card rounded-2xl p-8 border border-[#2DD4BF]/30 flex flex-col justify-between space-y-6 relative overflow-hidden">
            {/* Background Graphic Cell Visualizer */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-radial from-[#2DD4BF]/20 via-[#FF4D5E]/05 to-transparent blur-3xl pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-[#2DD4BF]/10 border border-[#2DD4BF]/30 font-mono text-xs text-[#2DD4BF]">
                  {currentStop.category}
                </span>
                <span className="font-mono text-xs text-[#FF4D5E] flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 fill-[#FF4D5E]" />
                  <span>PULSE RATE: 72 BPM</span>
                </span>
              </div>

              <div>
                <h3 className="font-display text-3xl text-white font-normal">{currentStop.name}</h3>
                <p className="font-body text-sm text-[#9E9EA9] mt-2 leading-relaxed">
                  {currentStop.functionText}
                </p>
              </div>

              {/* Micro Fact Box */}
              <div className="p-4 rounded-xl bg-white/03 border border-white/08 text-xs font-mono text-[#2DD4BF] flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-semibold block mb-0.5">EXPLO-FACT</span>
                  <span>{currentStop.microFact}</span>
                </div>
              </div>

              {/* Live Challenge */}
              <div className="p-5 rounded-xl bg-[#0D0D12] border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-white/70">MINI-CHALLENGE</span>
                  <span className="font-mono text-[11px] text-[#2DD4BF]">+50 REWARD PTS</span>
                </div>

                <p className="font-body text-sm text-white font-medium">
                  {currentStop.challengeQuestion}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentStop.options.map((option, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === currentStop.correctAnswer;
                    let btnStyle = 'bg-white/05 border-white/10 text-white hover:bg-white/10';
                    if (isSelected) {
                      btnStyle = isCorrect
                        ? 'bg-[#2DD4BF]/20 border-[#2DD4BF] text-white'
                        : 'bg-[#FF4D5E]/20 border-[#FF4D5E] text-white';
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleOptionClick(idx)}
                        className={`p-3 rounded-lg border text-left font-body text-xs transition-all duration-200 cursor-pointer flex items-center justify-between ${btnStyle}`}
                      >
                        <span>{option}</span>
                        {isSelected && isCorrect && <CheckCircle2 className="w-4 h-4 text-[#2DD4BF]" />}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className={`p-3 rounded-lg text-xs font-mono flex items-center gap-2 ${isAnsweredCorrectly ? 'bg-[#2DD4BF]/10 text-[#2DD4BF]' : 'bg-[#FF4D5E]/10 text-[#FF4D5E]'}`}>
                    <Award className="w-4 h-4" />
                    <span>
                      {isAnsweredCorrectly
                        ? 'Correct! Nova engine awarded +50 points and unlocked next anatomical node.'
                        : 'Not quite right. The Nova tutor suggests reviewing enzyme specificity!'}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Nav */}
            <div className="pt-4 border-t border-white/08 flex items-center justify-between relative z-10 font-mono text-xs text-[#5C5C68]">
              <span>STOP {activeStopIndex + 1} OF {pulseStops.length}</span>
              <button
                onClick={() => handleNextStop((activeStopIndex + 1) % pulseStops.length)}
                className="text-[#2DD4BF] hover:text-white transition-colors flex items-center gap-1 cursor-pointer font-medium"
              >
                <span>NEXT BIOLOGY NODE</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
