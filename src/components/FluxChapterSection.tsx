'use client';

import React, { useState } from 'react';
import { Beaker, Flame, Thermometer, Sparkles, RefreshCw, AlertCircle, TestTube } from 'lucide-react';
import { useNovaStore } from '@/store/useNovaStore';

interface ReactionCombination {
  id: string;
  reagentA: string;
  reagentB: string;
  resultColor: string;
  resultName: string;
  phValue: number;
  tempChange: string;
  gasBubble: boolean;
  equation: string;
  explanation: string;
}

const chemicalReactions: ReactionCombination[] = [
  {
    id: 'acid-base',
    reagentA: 'Hydrochloric Acid (HCl)',
    reagentB: 'Phenolphthalein + Sodium Hydroxide (NaOH)',
    resultColor: '#EC4899', // Bright Pink Phenolphthalein
    resultName: 'Neutralization Endpoint',
    phValue: 8.3,
    tempChange: '+4.2°C (Exothermic)',
    gasBubble: false,
    equation: 'HCl + NaOH → NaCl + H₂O',
    explanation: 'Phenolphthalein turns vivid magenta pink in basic solutions (pH > 8.2) as OH⁻ ions bind to indicator molecules.',
  },
  {
    id: 'baking-soda-vinegar',
    reagentA: 'Acetic Acid (CH₃COOH)',
    reagentB: 'Sodium Bicarbonate (NaHCO₃)',
    resultColor: '#22D3EE', // Cyan gas bubbling solution
    resultName: 'Carbon Dioxide Effervescence',
    phValue: 5.5,
    tempChange: '-2.1°C (Endothermic)',
    gasBubble: true,
    equation: 'CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑',
    explanation: 'Rapid double replacement produces carbonic acid, which decomposes immediately into water and energetic CO₂ gas bubbles!',
  },
  {
    id: 'copper-sulfate',
    reagentA: 'Copper Sulfate (CuSO₄)',
    reagentB: 'Ammonia Solution (NH₃)',
    resultColor: '#3B82F6', // Deep Royal Blue Complex
    resultName: 'Tetraamminecopper(II) Complex',
    phValue: 10.2,
    tempChange: '+1.5°C',
    gasBubble: false,
    equation: 'Cu²⁺ + 4NH₃ → [Cu(NH₃)₄]²⁺',
    explanation: 'Addition of ammonia ligands shifts light absorption into yellow wavelength bands, producing a striking royal sapphire blue complex.',
  },
];

export default function FluxChapterSection() {
  const [selectedReactionIndex, setSelectedReactionIndex] = useState(0);
  const [isPouring, setIsPouring] = useState(false);
  const [reactionComplete, setReactionComplete] = useState(true);
  const { addPoints } = useNovaStore();

  const currentReaction = chemicalReactions[selectedReactionIndex];

  const handleMixSolution = (idx: number) => {
    setSelectedReactionIndex(idx);
    setIsPouring(true);
    setReactionComplete(false);

    setTimeout(() => {
      setIsPouring(false);
      setReactionComplete(true);
      addPoints(40);
    }, 1200);
  };

  return (
    <section id="flux-chapter" className="relative py-28 px-6 md:px-12 bg-[#08080B] border-t border-white/05 overflow-hidden">
      {/* Reactive Violet & Indicator Cyan Ambient Background Glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gradient-to-l from-[#8B5CF6]/15 to-[#22D3EE]/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        {/* Chapter Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#8B5CF6] animate-pulse" />
              <span className="eyebrow text-[#8B5CF6]">WORLD 02 — CHEMISTRY NARRATIVE</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-white mt-3">
              FLUX: The <span className="italic text-[#8B5CF6]">Safe Reaction</span> Lab
            </h2>
          </div>
          <p className="font-body text-sm text-[#9E9EA9] max-w-md leading-relaxed">
            Conduct safe virtual experiments. Pour, heat, measure pH indicators, and watch real-time molecular synthesis.
          </p>
        </div>

        {/* Interactive Virtual Lab Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Reagent Selector & Equipment Panel */}
          <div className="lg:col-span-4 glass-card rounded-2xl p-6 border border-[#8B5CF6]/20 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="font-mono text-[11px] text-[#5C5C68] uppercase tracking-wider block">
                VIRTUAL REAGENT RACK
              </span>
              <div className="space-y-3">
                {chemicalReactions.map((reaction, idx) => (
                  <button
                    key={reaction.id}
                    onClick={() => handleMixSolution(idx)}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-300 border cursor-pointer flex items-center justify-between ${
                      selectedReactionIndex === idx
                        ? 'bg-[#8B5CF6]/15 border-[#8B5CF6] text-white shadow-lg shadow-[#8B5CF6]/10'
                        : 'bg-white/03 border-white/05 text-[#9E9EA9] hover:bg-white/08 hover:text-white'
                    }`}
                  >
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] text-[#22D3EE] block">EXPERIMENT 0{idx + 1}</span>
                      <span className="font-display text-sm font-medium text-white block">{reaction.resultName}</span>
                      <span className="font-mono text-[11px] text-[#5C5C68] block truncate max-w-[220px]">
                        {reaction.reagentA}
                      </span>
                    </div>
                    <TestTube className={`w-4 h-4 shrink-0 ${selectedReactionIndex === idx ? 'text-[#22D3EE]' : 'text-[#5C5C68]'}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Equipment Safety Badge */}
            <div className="p-4 rounded-xl bg-[#8B5CF6]/05 border border-[#8B5CF6]/15 space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs text-[#8B5CF6]">
                <Flame className="w-4 h-4" />
                <span>BUNSEN BURNER: READY</span>
              </div>
              <p className="font-mono text-[11px] text-[#9E9EA9]">
                Zero physical hazard safety protocol enabled by Nova Engine.
              </p>
            </div>
          </div>

          {/* Right Column: Reaction Beaker Stage */}
          <div className="lg:col-span-8 glass-card rounded-2xl p-8 border border-[#8B5CF6]/30 flex flex-col justify-between space-y-6 relative overflow-hidden">
            {/* Real-time Reaction Vessel Visualizer */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Animated Beaker Container */}
              <div className="md:col-span-5 flex flex-col items-center justify-center relative py-6">
                <div className="relative w-44 h-56 border-4 border-white/20 border-t-0 rounded-b-3xl bg-white/02 overflow-hidden flex flex-col justify-end p-2 shadow-2xl">
                  {/* Glass Graduation Marks */}
                  <div className="absolute top-4 left-3 space-y-4 font-mono text-[9px] text-white/30 select-none">
                    <div>- 200ml</div>
                    <div>- 150ml</div>
                    <div>- 100ml</div>
                    <div>- 50ml</div>
                  </div>

                  {/* Pouring Animation Stream */}
                  {isPouring && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-full bg-gradient-to-b from-[#22D3EE] to-purple-500 animate-pulse" />
                  )}

                  {/* Liquid Fill Level */}
                  <div
                    className="w-full rounded-b-2xl transition-all duration-1000 relative overflow-hidden"
                    style={{
                      height: reactionComplete ? '65%' : '20%',
                      backgroundColor: reactionComplete ? currentReaction.resultColor : '#334155',
                      boxShadow: `0 0 30px ${currentReaction.resultColor}80`,
                    }}
                  >
                    {/* Bubbling CO2 Gas Animation if applicable */}
                    {reactionComplete && currentReaction.gasBubble && (
                      <div className="absolute inset-0 flex justify-around items-end overflow-hidden">
                        <span className="w-2 h-2 rounded-full bg-white/60 animate-bounce mb-2" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-ping mb-6" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/70 animate-bounce mb-4" />
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => handleMixSolution(selectedReactionIndex)}
                  className="mt-4 px-4 py-2 rounded-full bg-white/05 hover:bg-white/10 text-xs font-mono text-white border border-white/10 flex items-center gap-2 cursor-pointer transition-all"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-[#22D3EE] ${isPouring ? 'animate-spin' : ''}`} />
                  <span>Re-trigger Reaction</span>
                </button>
              </div>

              {/* Reaction Metrics & Chemical Analysis */}
              <div className="md:col-span-7 space-y-5">
                <div>
                  <span className="font-mono text-xs text-[#22D3EE] uppercase tracking-wider block mb-1">
                    LIVE REACTION ANALYZER
                  </span>
                  <h3 className="font-display text-2xl font-normal text-white">
                    {currentReaction.resultName}
                  </h3>
                </div>

                {/* Chemical Equation Box */}
                <div className="p-3 rounded-lg bg-[#0D0D12] border border-white/10 font-mono text-xs text-[#22D3EE]">
                  <span className="text-[#5C5C68] block text-[10px] mb-1">BALANCED EQUATION</span>
                  {currentReaction.equation}
                </div>

                {/* Telemetry Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-white/03 border border-white/08">
                    <span className="font-mono text-[10px] text-[#9E9EA9] block">pH INDICATOR</span>
                    <span className="font-mono text-base font-semibold text-white">
                      pH {currentReaction.phValue}
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-white/03 border border-white/08">
                    <span className="font-mono text-[10px] text-[#9E9EA9] block">THERMAL DELTA</span>
                    <span className="font-mono text-base font-semibold text-[#8B5CF6]">
                      {currentReaction.tempChange}
                    </span>
                  </div>
                </div>

                <p className="font-body text-xs text-[#9E9EA9] leading-relaxed">
                  {currentReaction.explanation}
                </p>
              </div>
            </div>

            {/* Bottom Status */}
            <div className="pt-4 border-t border-white/08 flex items-center justify-between font-mono text-xs text-[#5C5C68]">
              <span>CHEMISTRY SIMULATION READY</span>
              <span className="text-[#8B5CF6]">MOLECULAR SYNTHESIS ACTIVE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
