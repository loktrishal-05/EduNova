'use client';

import React, { useState, useRef } from 'react';
import { Play, Pause, Award, Coins, CheckCircle2, ArrowRight, Sparkles, Volume2, VolumeX, Beaker, TestTube, Flame, ShieldCheck } from 'lucide-react';
import { useNovaStore } from '@/store/useNovaStore';

export interface ChemGameBeat {
  beatNumber: number;
  title: string;
  timestamp: string;
  secondsStart: number;
  coreConcept: string;
  explanation: string;
  question: string;
  options: string[];
  correctAnswer: number;
  whyExplanation: string;
  interactionType: string;
}

export interface ChemQuestLevel {
  id: string;
  levelNumber: number;
  title: string;
  systemName: string;
  accent: string;
  videoSrc: string;
  posterSrc: string;
  rewardCoins: number;
  badgeName: string;
  beats: ChemGameBeat[];
}

export const chemQuestLevels: ChemQuestLevel[] = [
  {
    id: 'labtools',
    levelNumber: 1,
    title: 'Virtual Lab Equipment & Safety Mastery',
    systemName: 'LAB APPARATUS & SAFETY',
    accent: '#8B5CF6',
    videoSrc: '/media/video/c1-labtools.mp4',
    posterSrc: '/media/image/flux-poster.jpg',
    rewardCoins: 150,
    badgeName: 'Safety Scout',
    beats: [
      {
        beatNumber: 1,
        title: 'Meet the Core Lab Tools',
        timestamp: '0:00 – 0:45',
        secondsStart: 0,
        coreConcept: 'Tool Identification & Laboratory Apparatus',
        explanation: 'Welcome to our virtual lab adventure! Every great scientist needs a trustworthy toolbelt, and today we’re meeting five essential lab companions: the beaker, test tube, Bunsen burner, pH strip, and safety goggles. Once you learn their names and shapes, you\'ll be ready to start discovering like a real chemist!',
        question: 'Which of the following is NOT one of our core virtual lab tools introduced in this scene?',
        options: ['Beaker', 'Bunsen burner', 'Microscope', 'pH strip'],
        correctAnswer: 2,
        whyExplanation: 'The five core apparatus introduced for equipment mastery in this lab module are beakers, test tubes, Bunsen burners, pH strips, and safety goggles.',
        interactionType: 'Tap-the-Equipment: Tap glowing 3D models of beaker, test tube, Bunsen burner, pH strip, and goggles on the workbench.',
      },
      {
        beatNumber: 2,
        title: 'What Each Tool Is For',
        timestamp: '0:45 – 1:45',
        secondsStart: 45,
        coreConcept: 'Specific Functions of Laboratory Apparatus',
        explanation: 'Each lab tool has a special superpower! Beakers and test tubes hold and mix liquid solutions, Bunsen burners supply heat for reactions, and pH strips test whether a liquid is acidic or basic. Knowing what each tool does helps us pick the right companion for every virtual experiment!',
        question: 'What is a pH strip used for in the virtual chemistry lab?',
        options: [
          'Heating up liquids',
          'Testing if a substance is acidic or basic',
          'Stirring large amounts of water',
          'Protecting your eyes from splashes',
        ],
        correctAnswer: 1,
        whyExplanation: 'pH strips are specialized tools used to measure acidity and basicity during reaction simulations.',
        interactionType: 'Drag-to-Match: Drag each tool icon to match its correct function card.',
      },
      {
        beatNumber: 3,
        title: 'Why Safety Gear Matters',
        timestamp: '1:45 – 2:30',
        secondsStart: 105,
        coreConcept: 'Personal Protective Equipment & Protocols',
        explanation: 'Science is full of exciting surprises, but protecting ourselves is always priority number one! Safety goggles shield your eyes from unexpected splashes and heat whenever you run experiments. Gearing up first ensures every virtual discovery stays fun and completely safe!',
        question: 'Why are safety goggles essential before starting any lab experiment?',
        options: [
          'They make test tubes heat up faster',
          'They shield your eyes from chemical splashes and heat',
          'They change the color of pH strips',
          'They measure liquid volumes accurately',
        ],
        correctAnswer: 1,
        whyExplanation: 'Safety gear like goggles protects the eyes from potential lab hazards during virtual experimentation.',
        interactionType: 'Drag-Label / Gear Up: Drag safety goggles onto explorer avatar face for pre-experiment safety check.',
      },
      {
        beatNumber: 4,
        title: 'One Golden Safety Rule to Remember',
        timestamp: '2:30 – 3:15',
        secondsStart: 150,
        coreConcept: 'Golden Rule of Lab Safety & Handling',
        explanation: 'Here is our golden rule: always complete safety checks and follow proper equipment handling before starting any experiment! In our virtual lab, taking a second to check your safety gear ensures every reaction runs smoothly. Keep this golden rule in mind, and you\'ll be a master scientist in no time!',
        question: 'What is the Golden Rule of virtual lab safety?',
        options: [
          'Mix random chemicals as fast as possible',
          'Always complete safety checks and proper equipment handling before experimenting',
          'Never use beakers or test tubes',
          'Turn on the Bunsen burner before putting on goggles',
        ],
        correctAnswer: 1,
        whyExplanation: 'Equipment mastery and pre-experiment safety checks ensure a secure, child-friendly learning environment.',
        interactionType: 'Multiple Choice Checkpoint: Select correct golden safety rule to trigger level completion.',
      },
    ],
  },
  {
    id: 'acidbase',
    levelNumber: 2,
    title: 'Acids, Bases & Indicators',
    systemName: 'CHEMICAL INDICATORS & pH',
    accent: '#22D3EE',
    videoSrc: '/media/video/c2-acidbase.mp4',
    posterSrc: '/media/image/flux-poster.jpg',
    rewardCoins: 150,
    badgeName: 'pH Pioneer',
    beats: [
      {
        beatNumber: 1,
        title: 'What Makes Something Acidic or Basic',
        timestamp: '0:00 – 0:45',
        secondsStart: 0,
        coreConcept: 'Fundamental Acid-Base Chemical Properties',
        explanation: 'Welcome back to our virtual chemistry adventure! Today, we\'re exploring the exciting world of acids and bases, two distinct chemical personalities found all around us. Learning whether a liquid is acidic or basic helps scientists predict exactly how different solutions will react when mixed together!',
        question: 'What are acids and bases in the chemistry lab?',
        options: [
          'Types of protective lab goggles',
          'Chemical properties used to describe how different liquids behave',
          'Tools used to heat liquids over a flame',
          'Solid pieces of metal found in rocks',
        ],
        correctAnswer: 1,
        whyExplanation: 'Acids and bases represent key chemical properties observed during laboratory experiments.',
        interactionType: 'Drag-to-Match: Drag mystery liquid cards into "Acidic Property" and "Basic Property" test tube stations.',
      },
      {
        beatNumber: 2,
        title: 'What an Indicator Does',
        timestamp: '0:45 – 1:30',
        secondsStart: 45,
        coreConcept: 'Chemical Indicators & Non-Destructive Testing',
        explanation: 'How can we tell if a mystery liquid is an acid or a base without touching or tasting it? That’s where chemical indicators, like pH strips, come to the rescue! Indicators act like specialized scientific tools that safely reveal a solution\'s hidden chemical identity.',
        question: 'What is the primary job of a chemical indicator like a pH strip?',
        options: [
          'To measure if a solution is acidic or basic',
          'To boil liquids inside a beaker',
          'To clean test tubes after an experiment',
          'To protect your hands from heat',
        ],
        correctAnswer: 0,
        whyExplanation: 'Indicators and pH strips are essential tools used for testing and identifying chemical solutions.',
        interactionType: 'Tap-the-Equipment: Tap glowing pH strip indicator tool on virtual workbench to equip it.',
      },
      {
        beatNumber: 3,
        title: 'Watching an Indicator\'s Color Change',
        timestamp: '1:30 – 2:30',
        secondsStart: 90,
        coreConcept: 'Color Shift Visual Observation',
        explanation: 'Watch closely as we dip our indicator into a solution! When an indicator meets an acid or a base, a reaction happens that causes a clear visual color change. By carefully observing these color shifts, you can instantly determine the exact pH level of your liquid!',
        question: 'What visual signal tells you that an indicator has detected an acid or a base?',
        options: [
          'The beaker turns into solid ice',
          'The indicator strip changes color',
          'The test tube starts floating',
          'The solution disappears completely',
        ],
        correctAnswer: 1,
        whyExplanation: 'Observing color shifts on indicators is the primary method for documenting chemical reactions in the lab.',
        interactionType: 'Reaction Simulation: Interactively dip virtual pH strip into beaker and record real-time color change.',
      },
      {
        beatNumber: 4,
        title: 'Everyday Acid & Base Examples (Lemon vs. Soap)',
        timestamp: '2:30 – 3:30',
        secondsStart: 150,
        coreConcept: 'Real-World Acid/Base Household Substances',
        explanation: 'Acids and bases aren\'t just found in scientific laboratories—they are part of your everyday life! Lemon juice is a famous example of an everyday acid, while household soap is a classic base. Once you know what to look for, you\'ll see chemistry working all around you every single day!',
        question: 'Which option correctly pairs an everyday household item with its chemical type?',
        options: [
          'Lemon juice = Base; Soap = Acid',
          'Lemon juice = Acid; Soap = Base',
          'Lemon juice = Gas; Soap = Solid metal',
          'Lemon juice = Heating tool; Soap = Safety gear',
        ],
        correctAnswer: 1,
        whyExplanation: 'Lemon juice is an everyday acidic liquid, while soap is a common household base.',
        interactionType: 'Drag-Label: Drag everyday items (lemon slice, soap bar) onto interactive pH scale.',
      },
    ],
  },
  {
    id: 'crystals',
    levelNumber: 3,
    title: 'Dissolving, Crystallization & Filtration',
    systemName: 'SOLUTIONS & SEPARATION',
    accent: '#8B5CF6',
    videoSrc: '/media/video/c3-crystals.mp4',
    posterSrc: '/media/image/flux-poster.jpg',
    rewardCoins: 150,
    badgeName: 'Crystal Master',
    beats: [
      {
        beatNumber: 1,
        title: 'How a Solid Dissolves into a Liquid',
        timestamp: '0:00 – 1:00',
        secondsStart: 0,
        coreConcept: 'Uniform Solution Formation',
        explanation: 'Welcome back to our virtual science lab adventure! When you stir a solid like salt into water, the tiny solid particles spread out so evenly between the liquid particles that they seem to disappear, forming a smooth solution.',
        question: 'What happens to a solid when it dissolves into a liquid in a beaker?',
        options: [
          'The solid turns into gas and floats away',
          'The solid particles spread out evenly throughout the liquid',
          'The liquid disappears completely',
          'The solid catches fire',
        ],
        correctAnswer: 1,
        whyExplanation: 'Dissolving occurs when solid particles break apart and distribute evenly inside the liquid solution.',
        interactionType: 'Reaction Simulation: Drag salt particles into virtual beaker of water and stir to dissolve.',
      },
      {
        beatNumber: 2,
        title: 'Salt Crystal Formation via Evaporation',
        timestamp: '1:00 – 2:15',
        secondsStart: 60,
        coreConcept: 'Evaporation & Geometric Crystallization',
        explanation: 'As the water warms up and evaporates into the air, there isn\'t enough liquid left to keep the solid particles separated. The remaining salt particles draw close together and lock into neat, organized geometric patterns called crystals!',
        question: 'Which process allows salt crystals to re-form from a salt-water solution?',
        options: [
          'Freezing the beaker in ice',
          'Adding more liquid to the mixture',
          'Evaporating the liquid water away',
          'Shaking the test tube rapidly',
        ],
        correctAnswer: 2,
        whyExplanation: 'As liquid evaporates, dissolved solid particles cluster back together into solid crystal structures.',
        interactionType: 'Tap-the-Equipment: Tap Bunsen burner control to heat solution and watch salt crystals re-form.',
      },
      {
        beatNumber: 3,
        title: 'Filtration: Separating Solids from Liquids',
        timestamp: '2:15 – 3:15',
        secondsStart: 135,
        coreConcept: 'Physical Mesh Filtration Separation',
        explanation: 'If you have undissolved solid particles floating in a liquid, filtration is your go-to lab technique! By pouring the mixture through a filter paper funnel into a beaker, the liquid flows through while the solid particles get trapped behind.',
        question: 'How does filtration separate an undissolved solid from a liquid?',
        options: [
          'It turns the solid into liquid water',
          'It allows the liquid to pass through while trapping solid particles in a filter',
          'It turns both the solid and liquid into gas',
          'It changes the color of the liquid using a pH strip',
        ],
        correctAnswer: 1,
        whyExplanation: 'Filter paper acts as a mesh barrier that lets liquid pass through while catching solid particles.',
        interactionType: 'Drag-Label / Assembly: Assemble filtration setup by dragging filter paper into funnel over beaker.',
      },
    ],
  },
  {
    id: 'sublimation',
    levelNumber: 4,
    title: 'Gas Formation & Sublimation',
    systemName: 'GAS KINETICS & PHASES',
    accent: '#22D3EE',
    videoSrc: '/media/video/c4-sublimation.mp4',
    posterSrc: '/media/image/flux-poster.jpg',
    rewardCoins: 150,
    badgeName: 'Gas Dynamics Explorer',
    beats: [
      {
        beatNumber: 1,
        title: 'Gas Formation During Reactions (Fizzy Bubbles)',
        timestamp: '0:00 – 1:00',
        secondsStart: 0,
        coreConcept: 'Effervescence & Reaction Gas Indicators',
        explanation: 'Welcome to another exciting experiment in our virtual science lab! When certain solutions react together, new gas molecules gather into floating bubbles that rise to the surface. Watching for these fizzy bubbles is one of the clearest visual signals that a chemical reaction is taking place right before your eyes!',
        question: 'What visual observation indicates that a gas is forming during a chemical reaction in a liquid?',
        options: [
          'The beaker freezes into solid ice',
          'Bubbles form and rise to the surface',
          'The liquid turns completely invisible',
          'The test tube doubles in size',
        ],
        correctAnswer: 1,
        whyExplanation: 'The formation and rising of bubbles is a primary visual sign of gas production in a liquid solution.',
        interactionType: 'Reaction Simulation: Mix two virtual solutions in beaker and watch gas bubbles form interactively.',
      },
      {
        beatNumber: 2,
        title: 'What Sublimation Is (Solid Straight to Gas)',
        timestamp: '1:00 – 2:00',
        secondsStart: 60,
        coreConcept: 'Direct Solid-to-Gas Physical Phase Shift',
        explanation: 'Have you ever seen a solid skip the liquid state entirely? Sublimation is a special phase change where a solid transforms directly into a gas! Instead of melting into a wet puddle first, the solid particles break free straight into an airy vapor.',
        question: 'What happens to a solid during the process of sublimation?',
        options: [
          'It melts into a liquid, then boils into a gas',
          'It transforms directly into a gas without becoming a liquid first',
          'It turns into a hard crystal lattice',
          'It dissolves instantly into water',
        ],
        correctAnswer: 1,
        whyExplanation: 'Sublimation is defined as the direct transition of a substance from solid straight to gas.',
        interactionType: 'Drag-to-Match: Drag "Solid → Gas Direct" state transformation card to match Sublimation.',
      },
      {
        beatNumber: 3,
        title: 'Everyday Sublimation Examples (Dry Ice)',
        timestamp: '2:00 – 3:00',
        secondsStart: 120,
        coreConcept: 'Real-World Gas & Dry Ice Sublimation',
        explanation: 'You can spot these gas transformations outside the lab every single day! Combining baking soda and vinegar produces fizzy carbon dioxide gas bubbles, while dry ice turns directly into thick fog gas through sublimation. Seeing state changes in everyday items shows how chemistry is active all around us!',
        question: 'Which of the following is an everyday example of sublimation?',
        options: [
          'Baking soda mixing with vinegar to form bubbles',
          'Dry ice turning directly into fog gas',
          'Ice melting into liquid water',
          'Salt dissolving in a beaker of water',
        ],
        correctAnswer: 1,
        whyExplanation: 'Dry ice (solid carbon dioxide) sublimates directly into gas at room temperature without turning liquid first.',
        interactionType: 'Mystery Checkpoint: Categorize baking soda + vinegar vs. dry ice into gas formation vs. sublimation.',
      },
    ],
  },
  {
    id: 'solutions',
    levelNumber: 5,
    title: 'Mixtures vs. Solutions',
    systemName: 'SOLUBILITY & MIXTURES',
    accent: '#8B5CF6',
    videoSrc: '/media/video/c5-solutions.mp4',
    posterSrc: '/media/image/flux-poster.jpg',
    rewardCoins: 150,
    badgeName: 'Solution Specialist',
    beats: [
      {
        beatNumber: 1,
        title: 'Mixture vs. Solution Differences',
        timestamp: '0:00 – 1:00',
        secondsStart: 0,
        coreConcept: 'General Mixtures vs. Uniform Solutions',
        explanation: 'Welcome to our virtual lab exploration! When you combine different substances together, you create a mixture, but when one substance dissolves so completely that it spreads out evenly through the liquid, you\'ve created a special kind of mixture called a solution.',
        question: 'What makes a solution different from a regular mixture?',
        options: [
          'In a solution, one substance dissolves evenly throughout another',
          'A solution can only be made using solid metals',
          'A regular mixture always turns into gas',
          'A solution requires safety goggles to freeze',
        ],
        correctAnswer: 0,
        whyExplanation: 'A solution is a uniform mixture where dissolved particles distribute evenly throughout the liquid.',
        interactionType: 'Drag-to-Match: Drag mystery beaker cards into "General Mixture" vs. "Uniform Solution" bins.',
      },
      {
        beatNumber: 2,
        title: 'Dissolving vs. Not Dissolving (Solubility)',
        timestamp: '1:00 – 2:00',
        secondsStart: 60,
        coreConcept: 'Soluble vs. Insoluble Behavior',
        explanation: 'When a soluble substance dissolves, its tiny particles break apart and fit right into the spaces between the liquid particles! But if a substance is insoluble, its particles clump together and settle at the bottom or float on top, staying clearly separate from the liquid.',
        question: 'What happens when an insoluble substance is added to a beaker of water?',
        options: [
          'It dissolves completely into invisible particles',
          'It remains separate and does not dissolve into the liquid',
          'It turns the water into gas bubbles immediately',
          'It heats up the beaker to a boil',
        ],
        correctAnswer: 1,
        whyExplanation: 'Insoluble materials do not break apart to dissolve into liquid solutions.',
        interactionType: 'Reaction Simulation: Stir two virtual test tubes interactively to observe soluble vs. insoluble behavior.',
      },
      {
        beatNumber: 3,
        title: 'Everyday Household Examples (Sugar vs. Sand)',
        timestamp: '2:00 – 3:00',
        secondsStart: 120,
        coreConcept: 'Kitchen & Beach Real-World Solutions',
        explanation: 'You see mixtures and solutions in your kitchen and at the beach every day! Stirring sugar into warm water creates a clear liquid solution because the sugar dissolves, whereas stirring sand into water forms a mixture where you can still see every grain of sand.',
        question: 'Which combination creates a true solution when stirred in a beaker of water?',
        options: ['Sand in water', 'Sugar in water', 'Pebbles in water', 'Plastic beads in water'],
        correctAnswer: 1,
        whyExplanation: 'Sugar dissolves in water to form a uniform solution, whereas sand remains undissolved in a mixture.',
        interactionType: 'Drag-Label: Drag sugar cube and sand bucket icons into beaker stations to test solubility.',
      },
    ],
  },
];

export default function ChemGameQuestSection() {
  const [activeLevelIndex, setActiveLevelIndex] = useState(0);
  const [activeBeatIndex, setActiveBeatIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [gameScore, setGameScore] = useState(0);
  const [levelCompleted, setLevelCompleted] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const { addPoints, studentStats } = useNovaStore();

  const currentLevel = chemQuestLevels[activeLevelIndex];
  const currentBeat = currentLevel.beats[activeBeatIndex];

  const handleLevelSelect = (idx: number) => {
    setActiveLevelIndex(idx);
    setActiveBeatIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(false);
    setLevelCompleted(false);
    setIsPlaying(false);
  };

  const handleBeatSelect = (beatIdx: number) => {
    setActiveBeatIndex(beatIdx);
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(false);

    if (videoRef.current) {
      videoRef.current.currentTime = currentLevel.beats[beatIdx].secondsStart;
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleAnswerSubmit = (optionIdx: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIdx);
    setIsAnswered(true);

    if (optionIdx === currentBeat.correctAnswer) {
      setIsCorrect(true);
      setGameScore((prev) => prev + 50);
      addPoints(50);
    } else {
      setIsCorrect(false);
    }
  };

  const handleNextBeat = () => {
    if (activeBeatIndex < currentLevel.beats.length - 1) {
      handleBeatSelect(activeBeatIndex + 1);
    } else {
      setLevelCompleted(true);
      addPoints(currentLevel.rewardCoins);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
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
    <section id="chem-quest-game" className="relative py-28 px-6 md:px-12 bg-[#08080B] border-t border-white/05 overflow-hidden">
      {/* Background Radial Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[550px] blur-[160px] pointer-events-none rounded-full transition-all duration-700 opacity-20"
        style={{ backgroundColor: currentLevel.accent }}
      />

      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <Beaker className="w-5 h-5" style={{ color: currentLevel.accent }} />
              <span className="eyebrow" style={{ color: currentLevel.accent }}>
                VIRTUAL CHEMISTRY LAB INTERACTIVE QUEST
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-white mt-3">
              FLUX: Virtual <span className="italic font-normal" style={{ color: currentLevel.accent }}>
                Chemistry Expeditions
              </span>
            </h2>
          </div>

          {/* Gamified Live Scoreboard */}
          <div className="flex items-center gap-4 glass-card p-4 rounded-2xl border border-white/10">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#8B5CF6]" />
              <div className="font-mono">
                <span className="text-[10px] text-[#9E9EA9] block">CHEMISTRY SCORE</span>
                <span className="text-base font-semibold text-white">{gameScore} PTS</span>
              </div>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div className="flex items-center gap-2">
              <Coins className="w-5 h-5 text-[#22D3EE]" />
              <div className="font-mono">
                <span className="text-[10px] text-[#9E9EA9] block">COINS REWARD</span>
                <span className="text-base font-semibold text-white">{studentStats.coins}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Level Navigation Bar */}
        <div className="glass-pill p-2 rounded-2xl flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {chemQuestLevels.map((lvl, idx) => (
              <button
                key={lvl.id}
                onClick={() => handleLevelSelect(idx)}
                className={`px-4 py-2.5 rounded-xl font-body text-xs font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  activeLevelIndex === idx
                    ? 'bg-white text-black shadow-lg shadow-white/10 scale-102 font-bold'
                    : 'bg-white/03 text-[#9E9EA9] hover:bg-white/08 hover:text-white'
                }`}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: lvl.accent }} />
                <span>C{lvl.levelNumber}: {lvl.systemName}</span>
              </button>
            ))}
          </div>

          <span className="hidden lg:inline-block font-mono text-xs text-[#5C5C68] px-4">
            CHEMISTRY QUEST {currentLevel.levelNumber} OF 5
          </span>
        </div>

        {/* Main Stage Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Video Stage */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden glass-card border border-white/10 shadow-2xl bg-[#0D0D12] group">
              <video
                ref={videoRef}
                key={currentLevel.videoSrc}
                poster={currentLevel.posterSrc}
                src={currentLevel.videoSrc}
                className="w-full h-full object-cover"
                playsInline
                muted={isMuted}
                onEnded={() => setIsPlaying(false)}
              />

              {/* Play Overlay */}
              {!isPlaying && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col items-center justify-center gap-4 transition-opacity duration-300">
                  <button
                    onClick={togglePlay}
                    className="w-20 h-20 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-2xl cursor-pointer"
                  >
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center text-black"
                      style={{ backgroundColor: currentLevel.accent }}
                    >
                      <Play className="w-6 h-6 fill-black ml-1" />
                    </div>
                  </button>
                  <div className="text-center space-y-1">
                    <p className="font-display text-base text-white font-medium">{currentBeat.title}</p>
                    <p className="font-mono text-xs text-[#9E9EA9]">TIMESTAMP: {currentBeat.timestamp}</p>
                  </div>
                </div>
              )}

              {/* Minimal Player Controls */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                  </button>
                  <span className="font-mono text-xs text-[#9E9EA9]">
                    BEAT {currentBeat.beatNumber} / {currentLevel.beats.length}
                  </span>
                </div>

                <button
                  onClick={toggleMute}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-white" />}
                </button>
              </div>
            </div>

            {/* Beat Selector */}
            <div className="space-y-3">
              <span className="eyebrow text-[#5C5C68] block">CHEMISTRY BEATS & CHECKPOINTS</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {currentLevel.beats.map((beat, idx) => (
                  <button
                    key={beat.beatNumber}
                    onClick={() => handleBeatSelect(idx)}
                    className={`p-3 rounded-xl text-left border transition-all duration-300 cursor-pointer flex flex-col justify-between h-20 ${
                      activeBeatIndex === idx
                        ? 'bg-white/10 text-white border-white/40 shadow-lg'
                        : 'bg-white/02 text-[#9E9EA9] border-white/05 hover:bg-white/05 hover:text-white'
                    }`}
                  >
                    <span className="font-mono text-[10px] block" style={{ color: currentLevel.accent }}>
                      BEAT 0{beat.beatNumber}
                    </span>
                    <span className="font-display text-xs font-medium text-white truncate block">
                      {beat.title}
                    </span>
                    <span className="font-mono text-[9px] text-[#5C5C68]">{beat.timestamp}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Quiz & Interactive Explanation */}
          <div className="lg:col-span-5 glass-card rounded-2xl p-8 border border-white/10 space-y-6 flex flex-col justify-between relative overflow-hidden">
            {levelCompleted ? (
              <div className="space-y-6 text-center py-8">
                <div className="w-20 h-20 rounded-full mx-auto bg-gradient-to-tr from-[#8B5CF6] to-[#22D3EE] flex items-center justify-center text-black shadow-2xl animate-bounce">
                  <Award className="w-10 h-10 text-black" />
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-xs text-[#8B5CF6] uppercase tracking-wider block">
                    CHEMISTRY QUEST MASTERED!
                  </span>
                  <h3 className="font-display text-3xl font-light text-white">
                    {currentLevel.badgeName}
                  </h3>
                  <p className="font-body text-xs text-[#9E9EA9] max-w-xs mx-auto">
                    You completed all {currentLevel.beats.length} chemistry beats! Awarded +{currentLevel.rewardCoins} EduCoins.
                  </p>
                </div>

                <div className="pt-4 flex justify-center gap-4">
                  <button
                    onClick={() => handleLevelSelect((activeLevelIndex + 1) % chemQuestLevels.length)}
                    className="px-6 py-3 rounded-full bg-white text-black font-body text-xs font-bold hover:bg-neutral-100 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span>Next Chemistry Level</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-white/08 pb-4">
                    <span className="font-mono text-xs text-[#9E9EA9] uppercase tracking-wider">
                      {currentBeat.coreConcept}
                    </span>
                    <span className="font-mono text-xs text-[#8B5CF6] flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      +50 PTS
                    </span>
                  </div>

                  <div>
                    <span className="font-mono text-[10px] text-[#5C5C68] block mb-1">
                      BEAT 0{currentBeat.beatNumber} • {currentBeat.timestamp}
                    </span>
                    <h3 className="font-display text-2xl text-white font-normal leading-tight">
                      {currentBeat.title}
                    </h3>
                  </div>

                  {/* Narrative Story Explanation */}
                  <div className="p-4 rounded-xl bg-white/03 border border-white/08 space-y-2">
                    <span className="eyebrow text-white/70 block">VIRTUAL LAB GUIDED STORY</span>
                    <p className="font-body text-xs sm:text-sm text-white/90 leading-relaxed">
                      {currentBeat.explanation}
                    </p>
                  </div>

                  {/* Interactive Question Card */}
                  <div className="p-5 rounded-xl bg-[#0D0D12] border border-white/10 space-y-4">
                    <span className="eyebrow text-[#8B5CF6] block">CHECKPOINT QUESTION</span>
                    <p className="font-body text-sm font-medium text-white">
                      {currentBeat.question}
                    </p>

                    <div className="space-y-2.5">
                      {currentBeat.options.map((option, optionIdx) => {
                        const isSelected = selectedOption === optionIdx;
                        const isRight = optionIdx === currentBeat.correctAnswer;
                        let btnStyle = 'bg-white/05 border-white/10 text-white hover:bg-white/10';

                        if (isAnswered) {
                          if (isRight) {
                            btnStyle = 'bg-[#8B5CF6]/20 border-[#8B5CF6] text-white font-semibold';
                          } else if (isSelected) {
                            btnStyle = 'bg-[#FF4D5E]/20 border-[#FF4D5E] text-white';
                          } else {
                            btnStyle = 'bg-white/02 border-white/05 text-[#5C5C68]';
                          }
                        }

                        return (
                          <button
                            key={optionIdx}
                            onClick={() => handleAnswerSubmit(optionIdx)}
                            className={`w-full p-3.5 rounded-xl border text-left font-body text-xs transition-all duration-200 cursor-pointer flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{option}</span>
                            {isAnswered && isRight && <CheckCircle2 className="w-4 h-4 text-[#8B5CF6]" />}
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation Feedback Box */}
                    {isAnswered && (
                      <div className={`p-4 rounded-xl text-xs font-body space-y-1 ${isCorrect ? 'bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 text-[#8B5CF6]' : 'bg-[#FF4D5E]/10 border border-[#FF4D5E]/30 text-[#FF4D5E]'}`}>
                        <span className="font-mono font-bold block">
                          {isCorrect ? '✓ CORRECT ANSWER! (+50 PTS)' : '✕ NOT QUITE RIGHT'}
                        </span>
                        <p className="text-white/90 font-body text-[11px] leading-relaxed">
                          {currentBeat.whyExplanation}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Micro Interaction Hint */}
                  <div className="p-3 rounded-lg bg-white/02 border border-white/05 font-mono text-[11px] text-[#9E9EA9] flex items-center gap-2">
                    <TestTube className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0" />
                    <span className="truncate">{currentBeat.interactionType}</span>
                  </div>
                </div>

                {/* Bottom Navigation */}
                <div className="pt-4 border-t border-white/08 flex items-center justify-between font-mono text-xs">
                  <span className="text-[#5C5C68]">
                    BEAT {activeBeatIndex + 1} OF {currentLevel.beats.length}
                  </span>

                  <button
                    onClick={handleNextBeat}
                    disabled={!isAnswered}
                    className={`px-5 py-2.5 rounded-full font-mono text-xs flex items-center gap-2 cursor-pointer transition-all ${
                      isAnswered
                        ? 'bg-white text-black font-semibold hover:bg-neutral-200'
                        : 'bg-white/05 text-[#5C5C68] border border-white/05 cursor-not-allowed'
                    }`}
                  >
                    <span>{activeBeatIndex < currentLevel.beats.length - 1 ? 'Next Beat' : 'Finish Level'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
