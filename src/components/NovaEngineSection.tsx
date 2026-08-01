'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sparkles, Eye, Volume2, Gamepad2, Send, Cpu, Check } from 'lucide-react';
import { useNovaStore } from '@/store/useNovaStore';

export default function NovaEngineSection() {
  const { novaEngineState, setModality } = useNovaStore();
  const [userQuery, setUserQuery] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'nova'; text: string }>>([
    {
      sender: 'nova',
      text: 'Hello explorer! I noticed you spent 45 seconds reviewing cellular ATP transfer. Would you prefer a 3D animated diagram, an audio breakdown, or a mini-game challenge?',
    },
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuery.trim()) return;

    const newMsgs = [...chatMessages, { sender: 'user' as const, text: userQuery }];
    setChatMessages(newMsgs);
    setUserQuery('');

    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'nova',
          text: `I hear you! Instead of giving the raw answer, let's break it into steps: First, what happens to glucose inside the cytoplasm during glycolysis?`,
        },
      ]);
    }, 800);
  };

  return (
    <section id="nova-engine" className="relative py-28 px-6 md:px-12 bg-[#08080B] border-t border-white/05 overflow-hidden">
      {/* Background Nova Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-radial from-[#2DD4BF]/10 via-[#8B5CF6]/10 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#2DD4BF]" />
            <span className="eyebrow text-[#2DD4BF]">CHAPTER 07 — ADAPTIVE TUTORING LAYER</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-light text-white leading-[1.08]">
            Meet <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#2DD4BF] via-[#8B5CF6] to-[#F59E0B]">The Nova Engine</span>
          </h2>
          <p className="font-body text-base text-[#9E9EA9] leading-relaxed">
            The Nova Engine sits quietly beneath every world. It observes comprehension speed, accuracy, and modality preference — adapting learning pathways in real time so no child feels left behind or bored.
          </p>
        </div>

        {/* Data-Viz Telemetry & Live Tutor Demo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Kinetic Data-Viz Behavior Dashboard */}
          <div className="lg:col-span-6 glass-card rounded-2xl p-8 border border-white/10 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/08 pb-4">
                <span className="font-mono text-xs text-[#2DD4BF] uppercase tracking-wider flex items-center gap-2">
                  <Cpu className="w-4 h-4" />
                  <span>LIVE ADAPTIVE TELEMETRY</span>
                </span>
                <span className="font-mono text-xs text-white/50">REALTIME MONITOR</span>
              </div>

              {/* Modality Selector Buttons */}
              <div className="space-y-3">
                <span className="eyebrow text-white/70 block">MODALITY PREFERENCE AUTO-SWITCH</span>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => setModality('visual')}
                    className={`p-3 rounded-xl border font-mono text-xs flex flex-col items-center gap-2 transition-all cursor-pointer ${
                      novaEngineState.modality === 'visual'
                        ? 'bg-[#2DD4BF]/20 border-[#2DD4BF] text-white'
                        : 'bg-white/03 border-white/08 text-[#9E9EA9] hover:bg-white/08'
                    }`}
                  >
                    <Eye className="w-4 h-4 text-[#2DD4BF]" />
                    <span>Visual</span>
                  </button>

                  <button
                    onClick={() => setModality('audio')}
                    className={`p-3 rounded-xl border font-mono text-xs flex flex-col items-center gap-2 transition-all cursor-pointer ${
                      novaEngineState.modality === 'audio'
                        ? 'bg-[#8B5CF6]/20 border-[#8B5CF6] text-white'
                        : 'bg-white/03 border-white/08 text-[#9E9EA9] hover:bg-white/08'
                    }`}
                  >
                    <Volume2 className="w-4 h-4 text-[#8B5CF6]" />
                    <span>Audio</span>
                  </button>

                  <button
                    onClick={() => setModality('interactive')}
                    className={`p-3 rounded-xl border font-mono text-xs flex flex-col items-center gap-2 transition-all cursor-pointer ${
                      novaEngineState.modality === 'interactive'
                        ? 'bg-[#F59E0B]/20 border-[#F59E0B] text-white'
                        : 'bg-white/03 border-white/08 text-[#9E9EA9] hover:bg-white/08'
                    }`}
                  >
                    <Gamepad2 className="w-4 h-4 text-[#F59E0B]" />
                    <span>Game Mini</span>
                  </button>
                </div>
              </div>

              {/* Real-time Meter Readings */}
              <div className="space-y-4 pt-2">
                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-[#9E9EA9]">Adaptive Difficulty Scaling</span>
                    <span className="text-[#2DD4BF]">Level 3 / 5</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/05 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#2DD4BF] to-[#8B5CF6] w-[60%]" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-[#9E9EA9]">Comprehension Accuracy</span>
                    <span className="text-white">{novaEngineState.studentAccuracy}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/05 overflow-hidden">
                    <div className="h-full bg-[#2DD4BF] w-[92%]" />
                  </div>
                </div>
              </div>

              {/* Behavior Rules Summary */}
              <div className="space-y-2 pt-2">
                <span className="eyebrow text-white/70 block">GUARANTEED TUTOR PROTOCOLS</span>
                <ul className="space-y-2 font-body text-xs text-[#9E9EA9]">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                    <span>Switches presentation format (Animation → Voice → Mini Game) instead of repeating identical text.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#8B5CF6] shrink-0" />
                    <span>Provides progressive step-by-step hints rather than giving raw answer keys.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#F59E0B] shrink-0" />
                    <span>Child-safe conversational guardrails with zero manipulative urgency.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-white/08 font-mono text-xs text-[#5C5C68] flex items-center justify-between">
              <span>NOVA CORE VERSION 4.8</span>
              <span className="text-[#2DD4BF]">ACTIVE TUTOR READY</span>
            </div>
          </div>

          {/* Right Column: Live Interactive AI Tutor Chat Widget with Nova Mascot */}
          <div className="lg:col-span-6 glass-card rounded-2xl p-6 border border-[#2DD4BF]/30 flex flex-col justify-between space-y-4">
            {/* Chat Header */}
            <div className="flex items-center justify-between border-b border-white/08 pb-4">
              <div className="flex items-center gap-3">
                {/* Nova Mascot Avatar */}
                {/* TODO: Swap nova-mascot.png between idle, thinking, and celebrating poses once multi-pose assets are generated */}
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#2DD4BF]/40 bg-[#08080B] flex items-center justify-center shadow-lg shadow-[#2DD4BF]/20">
                  <Image
                    src="/media/image/nova-mascot.png"
                    alt="Nova AI Tutor Mascot"
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                    unoptimized
                  />
                </div>
                <div>
                  <span className="font-display text-base font-medium text-white block">Nova Companion</span>
                  <span className="font-mono text-[10px] text-[#2DD4BF] block">ADAPTIVE SCIENCE TUTOR</span>
                </div>
              </div>

              <span className="px-3 py-1 rounded-full bg-[#2DD4BF]/10 border border-[#2DD4BF]/30 font-mono text-[10px] text-[#2DD4BF]">
                LIVE TUTOR DEMO
              </span>
            </div>

            {/* Chat Message Window */}
            <div className="space-y-4 max-h-[280px] overflow-y-auto pr-2 py-2">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-4 rounded-2xl font-body text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-white rounded-br-none'
                        : 'bg-[#0D0D12] border border-white/10 text-white/90 rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSendMessage} className="pt-2 flex items-center gap-2">
              <input
                type="text"
                value={userQuery}
                onChange={(e) => setUserQuery(e.target.value)}
                placeholder="Ask Nova a question or ask for a hint..."
                className="flex-1 px-4 py-3 rounded-xl bg-white/05 border border-white/10 text-xs font-body text-white placeholder-[#5C5C68] focus:outline-none focus:border-[#2DD4BF]"
              />
              <button
                type="submit"
                className="px-4 py-3 rounded-xl bg-[#2DD4BF] text-black hover:bg-[#26b8a6] transition-colors cursor-pointer flex items-center justify-center font-medium"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
