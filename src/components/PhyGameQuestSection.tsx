'use client';

import React, { useState, useRef } from 'react';
import { Play, Pause, Award, Coins, CheckCircle2, ArrowRight, Sparkles, Volume2, VolumeX, Gamepad2, Zap, Gauge, Flame, Compass } from 'lucide-react';
import { useNovaStore } from '@/store/useNovaStore';

export interface PhyGameBeat {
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

export interface PhyQuestLevel {
  id: string;
  levelNumber: number;
  title: string;
  systemName: string;
  accent: string;
  videoSrc: string;
  posterSrc: string;
  rewardCoins: number;
  rewardPoints: number;
  badgeName: string;
  beats: PhyGameBeat[];
}

export const phyQuestLevels: PhyQuestLevel[] = [
  {
    id: 'morning',
    levelNumber: 1,
    title: 'Morning Routine Physics',
    systemName: 'FLUIDS & CIRCUITS',
    accent: '#F59E0B',
    videoSrc: '/media/video/p1-morning.mp4',
    posterSrc: '/media/image/motion-poster.jpg',
    rewardCoins: 50,
    rewardPoints: 150,
    badgeName: 'Morning Master of Physics',
    beats: [
      {
        beatNumber: 1,
        title: 'The Morning Tap (Water Flow & Fluid Dynamics)',
        timestamp: '0:00 – 1:00',
        secondsStart: 0,
        coreConcept: 'Fluid Dynamics & Water Pressure',
        explanation: 'Have you ever wondered why water comes rushing out the moment you turn on the bathroom tap in the morning? It all comes down to fluid dynamics—water stored under pressure inside pipes moves instantly from high-pressure areas to low-pressure areas the second you give it an open path!',
        question: 'What causes water to flow out of the tap as soon as you turn the handle?',
        options: [
          'Gravity pulling air down the drain',
          'Water pressure inside the pipes pushing towards the open spout',
          'Heat making the water expand instantly',
          'Electricity pulling the water upward',
        ],
        correctAnswer: 1,
        whyExplanation: 'Fluids naturally flow from higher-pressure areas inside closed pipes out toward lower-pressure openings.',
        interactionType: 'Drag-Label Challenge: Drag pressure arrows and pipe labels to guide water from high pressure out through the tap.',
      },
      {
        beatNumber: 2,
        title: 'Flipping the Switch (How a Light Bulb Glows)',
        timestamp: '1:00 – 2:15',
        secondsStart: 60,
        coreConcept: 'Electrical Circuits & Lighting',
        explanation: 'When you flip the wall switch to brighten up your bedroom, you are closing a complete loop called an electrical circuit. This closed path lets electrical energy travel uninterrupted straight to the bulb, powering it up so it can glow!',
        question: 'Why does a light bulb turn on when you flip the wall switch?',
        options: [
          'The switch traps heat inside the light bulb',
          'The switch opens the wire so air can reach the bulb',
          'The switch closes the circuit loop, allowing electrical energy to reach the bulb',
          'The switch charges the glass with static electricity',
        ],
        correctAnswer: 2,
        whyExplanation: 'Electrical energy requires a continuous, closed circuit loop to reach and illuminate the bulb.',
        interactionType: 'Tap-the-Equipment: Tap the open switch on the 3D circuit board to close the loop and light up the bulb.',
      },
      {
        beatNumber: 3,
        title: 'Unlocking the Spark (Electricity Flowing)',
        timestamp: '2:15 – 3:30',
        secondsStart: 135,
        coreConcept: 'Continuous Charge Movement in Circuits',
        explanation: 'What does "electricity flowing" actually mean? Think of it like a continuous stream of tiny electrical charges moving along a conductive wire together, carrying power from a source all the way to your appliances!',
        question: 'What is actually happening when electricity "flows" through a wire?',
        options: [
          'Tiny electrical charges move continuously through the wire carrying energy',
          'Liquid water rushes through hollow copper tubes',
          'Air bubbles shoot back and forth to create light',
          'The wire melts into pure heat energy',
        ],
        correctAnswer: 0,
        whyExplanation: 'Electric currents consist of tiny charges moving continuously along a conductive path.',
        interactionType: 'Drag-to-Match: Match Power Source, Conductor Wire, Switch, and Bulb to their circuit roles.',
      },
    ],
  },
  {
    id: 'commute',
    levelNumber: 2,
    title: 'School Commute & Braking Dynamics',
    systemName: 'KINEMATICS & FRICTION',
    accent: '#3B82F6',
    videoSrc: '/media/video/p2-commute.mp4',
    posterSrc: '/media/image/motion-poster.jpg',
    rewardCoins: 75,
    rewardPoints: 200,
    badgeName: 'Master of Motion',
    beats: [
      {
        beatNumber: 1,
        title: 'What Speed Means (Kinematics & Motion)',
        timestamp: '0:00 – 0:50',
        secondsStart: 0,
        coreConcept: 'Speed & Motion (Kinematics)',
        explanation: 'When you head off to school in the morning, speed tells us how fast or slow you\'re changing position over time. Whether you are walking, riding a bicycle, or sitting on the bus, speed measures how much distance you cover in a set amount of time!',
        question: 'What does speed measure when you are traveling to school?',
        options: [
          'How heavy your bicycle or backpack is',
          'How much distance you cover over a specific amount of time',
          'How much energy the sun gives your bike tires',
          'The temperature of the air around you as you move',
        ],
        correctAnswer: 1,
        whyExplanation: 'Speed is the measure of distance traveled per unit of time.',
        interactionType: 'Drag-Label: Drag speed tags (Slow, Medium, Fast) onto travel paths based on distance covered on a timer.',
      },
      {
        beatNumber: 2,
        title: 'What Friction Is (Force & Friction)',
        timestamp: '0:50 – 1:45',
        secondsStart: 50,
        coreConcept: 'Friction as a Contact Force (Dynamics)',
        explanation: 'Ever wonder why your bicycle doesn\'t just keep rolling forever after you stop pedaling? That\'s thanks to friction—a hidden force that resists motion whenever two surfaces rub against each other!',
        question: 'What is friction?',
        options: [
          'An invisible magnetic pull from the sky',
          'A force created when two surfaces rub against each other that opposes motion',
          'The sound a bicycle bell makes when squeezed',
          'Heat energy stored inside a bicycle frame',
        ],
        correctAnswer: 1,
        whyExplanation: 'Friction is a contact force that resists the motion of surfaces moving against one another.',
        interactionType: 'Drag-to-Match: Pair moving objects (bike tire on road, shoe sole on pavement) with friction forces.',
      },
      {
        beatNumber: 3,
        title: 'Why Mechanical Brakes Stop a Bicycle',
        timestamp: '1:45 – 2:40',
        secondsStart: 105,
        coreConcept: 'Mechanical Braking Systems & Friction',
        explanation: 'When you squeeze the brake levers on your handlebars, cables pull brake pads tightly against the spinning wheels. The strong friction between the pads and the wheel rim slows down the wheel\'s rotation and brings your bike to a safe stop!',
        question: 'How do mechanical bicycle brakes work to stop your bike?',
        options: [
          'They blow cold air onto the chain to freeze the pedals',
          'They press brake pads against the wheels to create friction that slows the spinning',
          'They shoot magnets into the ground to lock the bike in place',
          'They reverse the direction of energy in the pedals',
        ],
        correctAnswer: 1,
        whyExplanation: 'Mechanical brakes apply friction directly to the wheels to convert motion into stopping power.',
        interactionType: 'Tap-the-Equipment: Tap brake lever and brake pads on 3D bicycle model to trigger braking.',
      },
      {
        beatNumber: 4,
        title: 'Why Road Surface Texture Matters',
        timestamp: '2:40 – 3:30',
        secondsStart: 160,
        coreConcept: 'Surface Texture & Friction Effects',
        explanation: 'The type of surface you ride on changes how much friction your tires experience! Smooth asphalt gives your tires steady grip to roll smoothly, while bumpy gravel or slippery ice changes friction levels, affecting how fast you can speed up or stop safely.',
        question: 'Why does the road surface matter when riding a bicycle?',
        options: [
          'Different road surfaces change the color of your tires',
          'Different surface textures change the amount of friction acting on your tires',
          'Smooth roads make your bicycle heavier',
          'Gravel roads remove gravity so you float',
        ],
        correctAnswer: 1,
        whyExplanation: 'Surface texture alters the friction and grip between tires and the ground.',
        interactionType: 'Multiple Choice Quiz: Test different surfaces (asphalt vs. gravel vs. ice) to see friction effects.',
      },
    ],
  },
  {
    id: 'playground',
    levelNumber: 3,
    title: 'Science City Playground Kinetics',
    systemName: 'PROJECTILES & GRAVITY',
    accent: '#F59E0B',
    videoSrc: '/media/video/p3-playground.mp4',
    posterSrc: '/media/image/motion-poster.jpg',
    rewardCoins: 75,
    rewardPoints: 200,
    badgeName: 'Playground Physicist',
    beats: [
      {
        beatNumber: 1,
        title: 'Throwing a Ball (Projectile Motion)',
        timestamp: '0:00 – 0:50',
        secondsStart: 0,
        coreConcept: 'Parabolic Projectile Arcs',
        explanation: 'When you toss a ball across the playground to a friend, it travels forward while rising up into the air, before gently curving back down toward the ground. That smooth, curved flight path is called projectile motion, created by your initial throw pushing it forward while another invisible force pulls it downward!',
        question: 'What causes a thrown ball to follow a curved path through the air on the playground?',
        options: [
          'The ball expands and floats like a helium balloon',
          'Your initial forward throw combines with the pull of gravity',
          'Air currents push the ball in a straight horizontal line forever',
          'Friction freezes the ball in mid-air',
        ],
        correctAnswer: 1,
        whyExplanation: 'Projectile motion occurs when an initial forward push combines with the constant downward pull of gravity.',
        interactionType: 'Drag-Label: Drag Forward Push, Peak Height, and Curved Path labels onto a ball flight arc.',
      },
      {
        beatNumber: 2,
        title: 'Why Things Fall (Earth Gravity)',
        timestamp: '0:50 – 1:40',
        secondsStart: 50,
        coreConcept: 'Gravitational Force Acceleration',
        explanation: 'Have you ever wondered why everything on the playground—from jumping kids to dropped basketballs—always comes back down to the ground? That is gravity at work, an invisible force pulling objects down toward the Earth so we stay safely grounded while we play!',
        question: 'What is gravity?',
        options: [
          'A pushing force created by wind blowing across the playground',
          'An invisible force that pulls objects toward the center of the Earth',
          'Electrical energy stored inside rubber playground tiles',
          'A magnetic force that only attracts metal objects',
        ],
        correctAnswer: 1,
        whyExplanation: 'Gravity is the force exerted by Earth that pulls objects toward its center.',
        interactionType: 'Tap-the-Equipment: Tap playground items (basketball, swing, climbing kid) to reveal gravity vectors.',
      },
      {
        beatNumber: 3,
        title: 'Staying Upright (Principles of Balance)',
        timestamp: '1:40 – 2:35',
        secondsStart: 100,
        coreConcept: 'Center of Gravity & Equilibrium',
        explanation: 'When you step onto a balance beam or sit on a seesaw, staying upright depends on balancing opposing forces! When the weight and forces on both sides are spread out evenly around your center of gravity, you stay perfectly steady without tipping over.',
        question: 'How do you stay balanced on a seesaw or balance beam?',
        options: [
          'By shifting all your weight onto one side as fast as possible',
          'By equalizing weights and forces around your center of gravity',
          'By speeding up until friction disappears',
          'By closing your eyes so gravity stops pulling',
        ],
        correctAnswer: 1,
        whyExplanation: 'Balance is maintained when opposing weights and forces are distributed evenly around the center of gravity.',
        interactionType: 'Drag-to-Match: Drag different-sized character figures onto opposite sides of a seesaw to balance it.',
      },
      {
        beatNumber: 4,
        title: 'Energy in Action (Energy Transformation)',
        timestamp: '2:35 – 3:30',
        secondsStart: 155,
        coreConcept: 'Potential to Kinetic Energy Transfer',
        explanation: 'As you climb up high and zoom down a slide or pump your legs on a swing, energy is constantly changing forms! The stored energy you gain by climbing to the top transforms into active motion energy as you slide down, showing how energy transfers from one form to another while you play!',
        question: 'What happens to your energy as you slide down a playground slide?',
        options: [
          'Stored potential energy transforms into kinetic motion energy',
          'All your energy disappears completely at the top',
          'Gravity turns off until you reach the bottom',
          'Your mass doubles as you move faster',
        ],
        correctAnswer: 0,
        whyExplanation: 'Energy transfers from stored potential energy at the top of the slide into kinetic motion energy as you travel downward.',
        interactionType: 'Multiple Choice Quiz: Identify potential vs. kinetic energy locations on interactive playground equipment.',
      },
    ],
  },
  {
    id: 'home',
    levelNumber: 4,
    title: 'Home Science & Everyday Energy',
    systemName: 'THERMODYNAMICS & LIGHT',
    accent: '#22D3EE',
    videoSrc: '/media/video/p4-home.mp4',
    posterSrc: '/media/image/motion-poster.jpg',
    rewardCoins: 75,
    rewardPoints: 200,
    badgeName: 'Home Science Investigator',
    beats: [
      {
        beatNumber: 1,
        title: 'Cooking Up Science (Heat Transfer)',
        timestamp: '0:00 – 0:50',
        secondsStart: 0,
        coreConcept: 'Thermodynamics & Heat Transfer',
        explanation: 'Whenever you cook a warm meal or boil water in the kitchen, thermal energy moves from hotter surfaces to cooler food through heat transfer. Thermal energy flows through direct contact from stove burner to pan, and warms your food until it\'s cooked just right!',
        question: 'How does heat transfer work when cooking food in a pan on the stove?',
        options: [
          'Coldness moves from the pan into the burner',
          'Thermal energy flows naturally from hotter objects to cooler objects',
          'Gravity pulls light out of the food',
          'Electricity evaporates the metal in the pot',
        ],
        correctAnswer: 1,
        whyExplanation: 'Heat transfer always moves thermal energy from an area of higher temperature to lower temperature.',
        interactionType: 'Drag-to-Match: Match heat sources (stovetop burner, hot oven, microwave) with heat transfer methods.',
      },
      {
        beatNumber: 2,
        title: 'Seeing Yourself (Light Reflection)',
        timestamp: '0:50 – 1:40',
        secondsStart: 50,
        coreConcept: 'Optics & Light Reflection',
        explanation: 'When you brush your teeth in the morning and look into the mirror, light rays bounce right off the flat, smooth glass surface straight back to your eyes! This smooth bouncing behavior is called reflection, letting you see a clear mirror image of yourself.',
        question: 'What allows a mirror to show a clear reflection of your face?',
        options: [
          'Light rays pass straight through the mirror and vanish',
          'Light rays bounce off the smooth surface directly back to your eyes',
          'The mirror absorbs all light and glows in the dark',
          'Sound waves convert light into color',
        ],
        correctAnswer: 1,
        whyExplanation: 'Mirrors reflect light rays off their smooth surface without scattering them.',
        interactionType: 'Drag-Label: Drag light rays and reflection angle arrows onto an interactive mirror diagram.',
      },
      {
        beatNumber: 3,
        title: 'Catching the Vibe (Sound Waves)',
        timestamp: '1:40 – 2:30',
        secondsStart: 100,
        coreConcept: 'Acoustics & Sound Wave Propagation',
        explanation: 'When you speak, your vocal cords vibrate back and forth, pushing surrounding air molecules together and apart in invisible ripples called sound waves. These traveling vibrations pass through the air continuously until they hit someone’s eardrum, letting them hear your voice!',
        question: 'How does sound travel through the air when you talk to a friend?',
        options: [
          'As invisible vibrations called sound waves passing through air molecules',
          'As tiny sparks of electrical energy jumping across the room',
          'By heating up air molecules until they glow',
          'By freezing air into solid sound particles',
        ],
        correctAnswer: 0,
        whyExplanation: 'Sound travels as mechanical wave vibrations through a medium like air.',
        interactionType: 'Tap-the-Equipment: Tap vibrating vocal cords and eardrum on screen to trace sound wave paths.',
      },
      {
        beatNumber: 4,
        title: 'Household Power & Home Appliances',
        timestamp: '2:30 – 3:30',
        secondsStart: 150,
        coreConcept: 'Electromagnetism & Household Power',
        explanation: 'From blenders and toaster ovens to refrigerators, everyday household appliances convert incoming electrical energy into heat, light, or mechanical motion! Electromagnetism lets electric currents power motor components and heating elements safely around your home.',
        question: 'What role does electricity play in powering home appliances like blenders or microwaves?',
        options: [
          'It cools down light waves so appliances do not melt',
          'It delivers electrical energy that appliances convert into motion, heat, or light',
          'It traps sound waves inside the motor',
          'It turns water into solid ice instantly',
        ],
        correctAnswer: 1,
        whyExplanation: 'Appliances rely on electrical currents to convert electric energy into useful work like heat or motion.',
        interactionType: 'Multiple Choice Quiz: Identify which energy output (heat, motion, or light) each home appliance produces.',
      },
    ],
  },
];

export default function PhyGameQuestSection() {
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

  const currentLevel = phyQuestLevels[activeLevelIndex];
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
    <section id="phy-quest-game" className="relative py-28 px-6 md:px-12 bg-[#08080B] border-t border-white/05 overflow-hidden">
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
              <Zap className="w-5 h-5" style={{ color: currentLevel.accent }} />
              <span className="eyebrow" style={{ color: currentLevel.accent }}>
                PHYSICS SCIENCE CITY INTERACTIVE QUEST
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-white mt-3">
              MOTION: Everyday <span className="italic font-normal" style={{ color: currentLevel.accent }}>
                Physics Expeditions
              </span>
            </h2>
          </div>

          {/* Gamified Live Scoreboard */}
          <div className="flex items-center gap-4 glass-card p-4 rounded-2xl border border-white/10">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#F59E0B]" />
              <div className="font-mono">
                <span className="text-[10px] text-[#9E9EA9] block">PHYSICS SCORE</span>
                <span className="text-base font-semibold text-white">{gameScore} PTS</span>
              </div>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div className="flex items-center gap-2">
              <Coins className="w-5 h-5 text-[#3B82F6]" />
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
            {phyQuestLevels.map((lvl, idx) => (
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
                <span>P{lvl.levelNumber}: {lvl.systemName}</span>
              </button>
            ))}
          </div>

          <span className="hidden lg:inline-block font-mono text-xs text-[#5C5C68] px-4">
            PHYSICS QUEST {currentLevel.levelNumber} OF 4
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
              <span className="eyebrow text-[#5C5C68] block">PHYSICS BEATS & CHECKPOINTS</span>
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
                <div className="w-20 h-20 rounded-full mx-auto bg-gradient-to-tr from-[#F59E0B] to-[#3B82F6] flex items-center justify-center text-black shadow-2xl animate-bounce">
                  <Award className="w-10 h-10 text-black" />
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-xs text-[#F59E0B] uppercase tracking-wider block">
                    PHYSICS QUEST MASTERED!
                  </span>
                  <h3 className="font-display text-3xl font-light text-white">
                    {currentLevel.badgeName}
                  </h3>
                  <p className="font-body text-xs text-[#9E9EA9] max-w-xs mx-auto">
                    You completed all {currentLevel.beats.length} physics beats! Awarded +{currentLevel.rewardCoins} Coins & +{currentLevel.rewardPoints} Science Points.
                  </p>
                </div>

                <div className="pt-4 flex justify-center gap-4">
                  <button
                    onClick={() => handleLevelSelect((activeLevelIndex + 1) % phyQuestLevels.length)}
                    className="px-6 py-3 rounded-full bg-white text-black font-body text-xs font-bold hover:bg-neutral-100 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span>Next Physics Level</span>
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
                    <span className="font-mono text-xs text-[#F59E0B] flex items-center gap-1">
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
                    <span className="eyebrow text-white/70 block">SCIENCE CITY GUIDED STORY</span>
                    <p className="font-body text-xs sm:text-sm text-white/90 leading-relaxed">
                      {currentBeat.explanation}
                    </p>
                  </div>

                  {/* Interactive Question Card */}
                  <div className="p-5 rounded-xl bg-[#0D0D12] border border-white/10 space-y-4">
                    <span className="eyebrow text-[#F59E0B] block">CHECKPOINT QUESTION</span>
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
                            btnStyle = 'bg-[#F59E0B]/20 border-[#F59E0B] text-white font-semibold';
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
                            {isAnswered && isRight && <CheckCircle2 className="w-4 h-4 text-[#F59E0B]" />}
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation Feedback Box */}
                    {isAnswered && (
                      <div className={`p-4 rounded-xl text-xs font-body space-y-1 ${isCorrect ? 'bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#F59E0B]' : 'bg-[#FF4D5E]/10 border border-[#FF4D5E]/30 text-[#FF4D5E]'}`}>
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
                    <Gauge className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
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
