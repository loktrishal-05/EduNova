'use client';

import React, { useState, useRef } from 'react';
import { Play, Pause, Award, Coins, CheckCircle2, ArrowRight, Sparkles, Volume2, VolumeX, Gamepad2, Activity, Heart, ShieldCheck, Dumbbell, Shield, Droplets } from 'lucide-react';
import { useNovaStore } from '@/store/useNovaStore';

export interface GameScene {
  sceneNumber: number;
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

export interface BioQuestLevel {
  id: string;
  levelNumber: number;
  title: string;
  systemName: string;
  accent: string;
  videoSrc: string;
  posterSrc: string;
  rewardCoins: number;
  badgeName: string;
  scenes: GameScene[];
}

export const bioQuestLevels: BioQuestLevel[] = [
  {
    id: 'digestive',
    levelNumber: 1,
    title: 'The Digestive System Expedition',
    systemName: 'DIGESTIVE SYSTEM',
    accent: '#2DD4BF',
    videoSrc: '/media/video/b1-digestive.mp4',
    posterSrc: '/media/image/pulse-poster.jpg',
    rewardCoins: 250,
    badgeName: 'Micro-Explorer: Digestive Master',
    scenes: [
      {
        sceneNumber: 1,
        title: 'The Mouth (Chewing & Softening)',
        timestamp: '0:00 – 0:40',
        secondsStart: 0,
        coreConcept: 'Ingestion & Chemical Breakdown',
        explanation: 'Welcome aboard, micro-explorer! Our journey begins right in the mouth, where your sharp teeth chop and grind food into small bits while saliva mixes in to soften it up and start chemical breakdown. It turns every bite into a smooth, easy-to-swallow package ready for the next slide down!',
        question: 'What two things work together in the mouth to start breaking down food?',
        options: ['Acid and blood', 'Teeth and saliva', 'Muscle waves and oxygen', 'Water and bones'],
        correctAnswer: 1,
        whyExplanation: 'Teeth mechanically chew food while saliva chemically softens it for swallowing.',
        interactionType: 'Drag-label: Drag and place "Teeth" and "Saliva" onto the 3D mouth model.',
      },
      {
        sceneNumber: 2,
        title: 'The Esophagus (Muscle Waves)',
        timestamp: '0:41 – 1:15',
        secondsStart: 41,
        coreConcept: 'Peristalsis & Muscle Movement',
        explanation: 'Down we go into the esophagus! Special wave-like muscle squeezes push food smoothly downward, even if you were hanging upside down. It acts like a slide powered by gentle muscle waves to guide our journey safely toward the stomach.',
        question: 'How does food travel down the esophagus into the stomach?',
        options: [
          'Gravity pulls it straight down on its own',
          'Wave-like muscle movements squeeze it along',
          'Stomach acid pulls it in like a vacuum',
          'Air pressure blows it through the tube',
        ],
        correctAnswer: 1,
        whyExplanation: 'Rhythmic muscle contractions squeeze together in waves to push food downward.',
        interactionType: 'Tap-the-organ: Tap the esophagus tube to trigger wave-like muscle contractions.',
      },
      {
        sceneNumber: 3,
        title: 'The Stomach (Acid Breakdown)',
        timestamp: '1:16 – 2:00',
        secondsStart: 76,
        coreConcept: 'Chemical Acid Breakdown',
        explanation: 'We’ve splashed into the stomach! Strong stomach acids and churning stomach walls turn those swallowed bits into a soupy liquid. This powerful chemical breakdown makes sure food is broken into tiny pieces our body can use.',
        question: 'What is the primary role of stomach acid during digestion?',
        options: [
          'Absorbing nutrients straight into the blood',
          'Breaking chewed food down into a soupy liquid',
          'Soaking up extra water from leftovers',
          'Pumping oxygen through the body',
        ],
        correctAnswer: 1,
        whyExplanation: 'Stomach acid chemically breaks down food particles into a fine liquid mixture.',
        interactionType: 'Drag-to-match: Match "Stomach Acid" with "Chemical Breakdown".',
      },
      {
        sceneNumber: 4,
        title: 'The Small Intestine (Nutrient Absorption)',
        timestamp: '2:01 – 2:50',
        secondsStart: 121,
        coreConcept: 'Nutrient Absorption into Circulation',
        explanation: 'Now we enter the winding turns of the small intestine! This is where the main magic happens: essential nutrients pass through the intestine walls so your body gets energy to grow and stay strong. It’s the ultimate pit stop for absorbing nutrients!',
        question: 'What key process happens inside the small intestine?',
        options: [
          'Food is chewed into smaller pieces',
          'Essential nutrients are absorbed into the body',
          'Water is turned into stomach acid',
          'Solid waste is packed up for elimination',
        ],
        correctAnswer: 1,
        whyExplanation: 'The small intestine absorbs digested nutrients into the body so cells can use them for energy and growth.',
        interactionType: 'Tap-the-organ: Tap floating nutrient particles as they pass through the intestinal wall.',
      },
      {
        sceneNumber: 5,
        title: 'The Large Intestine (Water Absorption)',
        timestamp: '2:51 – 3:30',
        secondsStart: 171,
        coreConcept: 'Water Absorption & Waste Elimination',
        explanation: 'Finally, we reach the large intestine for the closing step! Here, your body absorbs remaining water so you stay hydrated, while leftover waste is packed up to be eliminated. And just like that, our step-by-step journey through the digestive system is complete!',
        question: 'What does the large intestine soak up before waste leaves the body?',
        options: ['Chewed food bits', 'Stomach acid', 'Leftover water', 'Oxygen bubbles'],
        correctAnswer: 2,
        whyExplanation: 'The large intestine absorbs remaining water from unabsorbed material prior to elimination.',
        interactionType: 'Drag-label: Drag "Water Absorption" and "Elimination Zone" onto the 3D model.',
      },
    ],
  },
  {
    id: 'nervous',
    levelNumber: 2,
    title: 'The Nervous System Super-Highway',
    systemName: 'NERVOUS SYSTEM',
    accent: '#8B5CF6',
    videoSrc: '/media/video/b2-nervous.mp4',
    posterSrc: '/media/image/hero-poster.jpg',
    rewardCoins: 200,
    badgeName: 'Synapse Spark: Nervous System Master',
    scenes: [
      {
        sceneNumber: 1,
        title: 'What a Nerve Signal Is',
        timestamp: '0:00 – 0:45',
        secondsStart: 0,
        coreConcept: 'Neural Impulse Highways',
        explanation: 'Welcome back, micro-explorer! Today, we\'re stepping inside the body\'s super-fast communication highway—the nervous system. A nerve signal is like a tiny electrical message that zooms along neural pathways at lightning speed to share information across your entire body!',
        question: 'What is a nerve signal?',
        options: [
          'A bubble of air moving through blood vessels',
          'A tiny electrical message traveling along neural pathways',
          'A muscle wave pushing liquid forward',
          'A chemical liquid breaking down food',
        ],
        correctAnswer: 1,
        whyExplanation: 'Nerve signals act as electrical impulses that travel through neural pathways to send information around the body.',
        interactionType: 'Drag-label: Drag label "Nerve Signal" to the active neural pathway.',
      },
      {
        sceneNumber: 2,
        title: 'Brain Signal Transmission to Limbs',
        timestamp: '0:46 – 1:30',
        secondsStart: 46,
        coreConcept: 'Brain Command Central',
        explanation: 'When you decide to wiggle your fingers or kick a ball, your brain acts as command central! It instantly creates a message and transmits it down through your nerves straight to the muscles in your hand or leg. Before you even realize it, your body moves right on command!',
        question: 'Where do intentional movement messages originate before traveling to your hand or leg muscles?',
        options: ['In your stomach', 'Inside skin cells', 'In your brain', 'In your bones'],
        correctAnswer: 2,
        whyExplanation: 'The brain generates and transmits electrical signals along neural pathways to move muscles in limbs.',
        interactionType: 'Tap-the-organ: Tap the brain to launch a signal wave down to leg muscles.',
      },
      {
        sceneNumber: 3,
        title: 'Reflex Actions (Hot Touch)',
        timestamp: '1:31 – 2:15',
        secondsStart: 91,
        coreConcept: 'Automatic Protective Reflexes',
        explanation: 'Ouch! If your finger touches something hot, your body doesn\'t wait around for you to think about what to do. A lightning-fast reflex action jumps into gear, sending an immediate emergency signal to pull your hand away right away to keep you safe!',
        question: 'Why does a reflex action happen so quickly when you touch something hot?',
        options: [
          'The body waits for you to think about what to do next',
          'It triggers an immediate automatic response to protect your body',
          'Heat melts the nerve signals into liquid',
          'Stomach acid absorbs the heat signal',
        ],
        correctAnswer: 1,
        whyExplanation: 'Reflex actions are rapid, automatic responses designed to protect the body immediately during unexpected danger.',
        interactionType: 'Drag-to-match: Match "Hot Surface Touch" with "Automatic Reflex Action".',
      },
      {
        sceneNumber: 4,
        title: 'Reaction-Time Measurement',
        timestamp: '2:16 – 3:00',
        secondsStart: 136,
        coreConcept: 'Signal Processing & Response Speed',
        explanation: 'Think about catching a falling object or grabbing a ball in mid-air—that’s reaction time in action! It measures how quickly your eyes detect an event, send signals through your nervous system, and instruct your muscles to respond.',
        question: 'What does your reaction time measure?',
        options: [
          'How much water your body absorbs',
          'How quickly your brain and nerves process a signal and move your muscles',
          'The strength of your stomach acid',
          'How fast your heart pumps blood',
        ],
        correctAnswer: 1,
        whyExplanation: 'Reaction time measures the speed at which sensory signals travel along neural pathways to trigger a muscle response.',
        interactionType: 'Tap challenge: Tap the falling target as fast as possible to test virtual reaction time.',
      },
    ],
  },
  {
    id: 'respiratory',
    levelNumber: 3,
    title: 'The Respiratory System Venture',
    systemName: 'RESPIRATORY SYSTEM',
    accent: '#22D3EE',
    videoSrc: '/media/video/b3-respiratory.mp4',
    posterSrc: '/media/image/pulse-poster.jpg',
    rewardCoins: 200,
    badgeName: 'Lung Venture: Respiratory Master',
    scenes: [
      {
        sceneNumber: 1,
        title: 'Why We Breathe (Cellular Energy)',
        timestamp: '0:00 – 0:45',
        secondsStart: 0,
        coreConcept: 'Oxygen Delivery for ATP Energy',
        explanation: 'Welcome back, micro-cell-sized explorer! Every single cell in your body needs energy to keep you moving, thinking, and playing, and breathing is how we capture fresh oxygen to fuel that process. Every breath you take delivers oxygen straight to your body so your internal engine stays running strong!',
        question: 'Why does your body need to breathe in fresh oxygen?',
        options: [
          'To keep your teeth clean',
          'To supply your cells with oxygen needed to make energy',
          'To cool down stomach acid',
          'To pump blood through your bones',
        ],
        correctAnswer: 1,
        whyExplanation: 'Breathing supplies essential oxygen to body cells so they can produce energy.',
        interactionType: 'Drag-to-match: Match "Inhaled Oxygen" with "Cellular Energy".',
      },
      {
        sceneNumber: 2,
        title: 'Air Path & Dynamic Lung Expansion',
        timestamp: '0:46 – 1:30',
        secondsStart: 46,
        coreConcept: 'Airway Flow & Elastic Chest Expansion',
        explanation: 'Let\'s follow the journey of a breath through the respiratory tract! Air enters through your nose or mouth, glides down your windpipe, and flows directly into your lungs. As air fills them up, your dynamic lungs expand like soft balloons to hold everything you took in!',
        question: 'What happens to your lungs when air travels down your airway into them?',
        options: [
          'They shrink into tiny solid balls',
          'They fill up with stomach acid',
          'They expand dynamically to hold incoming air',
          'They stop moving completely',
        ],
        correctAnswer: 2,
        whyExplanation: 'Inhaled air travels through the airways into the lungs, causing them to dynamically expand.',
        interactionType: 'Tap-the-organ: Tap the lungs on screen to watch the 3D model expand.',
      },
      {
        sceneNumber: 3,
        title: 'Oxygen & Carbon Dioxide Swap Meet',
        timestamp: '1:31 – 2:20',
        secondsStart: 91,
        coreConcept: 'Alveolar Gas Exchange',
        explanation: 'Deep inside your lungs, a microscopic swap meet takes place! Fresh oxygen from the air moves straight into your bloodstream, while carbon dioxide waste leaves your blood so you can breathe it out. It’s a continuous trading system that keeps fresh oxygen coming in and waste going out!',
        question: 'What gas exchange takes place inside the lungs during breathing?',
        options: [
          'Water is swapped for stomach acid',
          'Fresh oxygen enters the blood while carbon dioxide waste leaves',
          'Nitrogen turns into solid bone',
          'Blood cells absorb food particles',
        ],
        correctAnswer: 1,
        whyExplanation: 'The lungs facilitate gas exchange where oxygen passes into the blood and carbon dioxide waste is removed.',
        interactionType: 'Drag-label: Drag "Oxygen In" and "Carbon Dioxide Out" to their correct spots on the gas exchange model.',
      },
      {
        sceneNumber: 4,
        title: 'Exercise & Breathing Rate Adaptation',
        timestamp: '2:21 – 3:00',
        secondsStart: 141,
        coreConcept: 'Physical Activity Demand Scaling',
        explanation: 'Ever notice how fast you breathe when you run or jump? When you exercise, your hard-working muscles demand extra energy, so your body automatically speeds up your breathing rate! By taking faster breaths, your lungs deliver all the extra oxygen your active body needs.',
        question: 'Why does your breathing rate speed up during physical exercise?',
        options: [
          'Your stomach needs extra room to digest food',
          'Your active muscles need extra oxygen to keep making energy',
          'Your lungs need to cool down nerve signals',
          'Your bones become heavier during motion',
        ],
        correctAnswer: 1,
        whyExplanation: 'Physical activity increases muscle workload, raising oxygen demand and accelerating the breathing rate.',
        interactionType: 'Tap challenge: Select workout pace speed to watch breathing rate dynamically accelerate.',
      },
    ],
  },
  {
    id: 'circulatory',
    levelNumber: 4,
    title: 'The Circulatory Transit Network',
    systemName: 'CIRCULATORY SYSTEM',
    accent: '#FF4D5E',
    videoSrc: '/media/video/b4-circulatory.mp4',
    posterSrc: '/media/image/pulse-poster.jpg',
    rewardCoins: 200,
    badgeName: 'Pulse Runner: Circulatory Master',
    scenes: [
      {
        sceneNumber: 1,
        title: 'Continuous Blood Flow Transit',
        timestamp: '0:00 – 0:45',
        secondsStart: 0,
        coreConcept: 'Circulation Loop Delivery',
        explanation: 'Welcome aboard, micro-cell-sized explorer! Our journey takes us onto the body\'s ultimate transit network, where blood continuously flows in a real-time loop to transport vital materials to every cell. It\'s a non-stop delivery system that keeps your entire body connected and energized!',
        question: 'What is the main purpose of blood flowing continuously through your body?',
        options: [
          'To keep your skin cool',
          'To carry stomach acid to your teeth',
          'To transport vital materials to cells throughout the body',
          'To hold your bones in place',
        ],
        correctAnswer: 2,
        whyExplanation: 'Blood flows continuously in a real-time loop to transport essential supplies like oxygen and nutrients to cells across the body.',
        interactionType: 'Tap-the-organ: Tap the circulatory pathway to trigger real-time blood flow animation.',
      },
      {
        sceneNumber: 2,
        title: 'The Heart as a Muscular Pump',
        timestamp: '0:46 – 1:30',
        secondsStart: 46,
        coreConcept: 'Cardiac Contraction & Propulsion',
        explanation: 'At the center of this highway sits your heart, working nonstop as a powerful muscular pump! With every single beat, the heart squeezes to push fresh blood out through your body and draw returning blood back in. It’s the engine that powers the entire circulation loop!',
        question: 'How does the heart keep blood moving continuously through the body?',
        options: [
          'By filtering water like a sponge',
          'By acting as a muscular pump that squeezes blood forward',
          'By using nerve signals to push air',
          'By absorbing nutrients directly from food',
        ],
        correctAnswer: 1,
        whyExplanation: 'The heart functions as a central muscular pump that propels blood through vessels with every contraction.',
        interactionType: 'Tap-the-organ: Tap the heart muscle to activate its pumping motion and watch blood propel into main vessels.',
      },
      {
        sceneNumber: 3,
        title: 'Arteries vs. Veins vs. Capillaries',
        timestamp: '1:31 – 2:20',
        secondsStart: 91,
        coreConcept: 'Vessel Types & Directional Flow',
        explanation: 'Blood travels through three main types of highways: sturdy arteries carry fresh blood away from the heart, veins return blood back to the heart, and microscopic capillaries connect them to deliver supplies right to individual cells! Each vessel has a distinct job to keep blood moving in the right direction.',
        question: 'Which vessels carry blood away from the heart, and which return blood back to it?',
        options: [
          'Capillaries carry blood away; veins connect to cells',
          'Arteries carry blood away from the heart; veins return blood back',
          'Veins carry blood away from the heart; arteries store water',
          'Stomach vessels push blood away; brain vessels pull it back',
        ],
        correctAnswer: 1,
        whyExplanation: 'Arteries direct blood flow away from the heart while veins guide blood back toward the heart.',
        interactionType: 'Drag-label: Drag labels "Artery", "Vein", and "Capillary" onto the 3D diagram.',
      },
      {
        sceneNumber: 4,
        title: 'Red Blood Cells & Oxygen Mission',
        timestamp: '2:21 – 3:00',
        secondsStart: 141,
        coreConcept: 'Hemoglobin Oxygen Transport',
        explanation: 'Zooming in closer, you\'ll see tiny red blood cells floating along like microscopic delivery vehicles! Their special mission is cellular transport—picking up fresh oxygen in the lungs and dropping it off at cells that need energy to function.',
        question: 'What is the primary delivery mission of red blood cells?',
        options: [
          'To dissolve food particles in stomach acid',
          'To carry electrical reflex signals to muscles',
          'To transport oxygen to cells throughout the body',
          'To absorb excess water in the large intestine',
        ],
        correctAnswer: 2,
        whyExplanation: 'Red blood cells perform cellular transport, delivering oxygen to cells across the body.',
        interactionType: 'Drag-to-match: Match "Red Blood Cell" with "Oxygen Cellular Transport".',
      },
    ],
  },
  {
    id: 'skeletal',
    levelNumber: 5,
    title: 'The Skeletal Suit of Armor',
    systemName: 'SKELETAL SYSTEM',
    accent: '#F59E0B',
    videoSrc: '/media/video/b5-skeletal.mp4',
    posterSrc: '/media/image/pulse-poster.jpg',
    rewardCoins: 200,
    badgeName: 'Bone Builder: Skeletal Master',
    scenes: [
      {
        sceneNumber: 1,
        title: 'Bones Support & Organ Armor',
        timestamp: '0:00 – 0:45',
        secondsStart: 0,
        coreConcept: 'Structural Scaffold & Defense',
        explanation: 'Welcome back, micro-cell-sized explorer! Your skeleton is your body’s sturdy internal scaffold, giving you shape and holding you upright so you can stand tall. It also acts like a built-in suit of armor, protecting delicate internal organs from everyday bumps and falls!',
        question: 'What are two main jobs that your bones perform for your body?',
        options: [
          'Digesting food and pumping blood',
          'Providing structural support and protecting internal organs',
          'Carrying oxygen and filtering water',
          'Creating stomach acid and reflex signals',
        ],
        correctAnswer: 1,
        whyExplanation: 'Bones serve as the body\'s supportive framework while forming protective structures around vital internal organs.',
        interactionType: 'Drag-to-match: Match "Skull & Ribcage" with "Organ Protection" and "Spine & Legs" with "Body Support".',
      },
      {
        sceneNumber: 2,
        title: 'Major Bone Groups in the Body',
        timestamp: '0:46 – 1:30',
        secondsStart: 46,
        coreConcept: 'Skeletal Regions & Skull Defense',
        explanation: 'As we zoom through our 3D skeletal world, you’ll notice that your bones are organized into distinct groups working together. From the rounded skull guarding your brain to the flexible spine and long leg bones, each group has a specialized shape to do its job!',
        question: 'Which major bone group forms a protective shield around your brain?',
        options: ['The ribs', 'The spine', 'The skull', 'The leg bones'],
        correctAnswer: 2,
        whyExplanation: 'The skull forms a hard bone group designed specifically to enclose and protect the brain.',
        interactionType: 'Drag-label: 3D drag-and-drop identification of Skull, Spine, Ribcage, and Limb Bones.',
      },
      {
        sceneNumber: 3,
        title: 'Joint Articulation & Flexibility',
        timestamp: '1:31 – 2:15',
        secondsStart: 91,
        coreConcept: 'Skeletal Articulation & Pivot Points',
        explanation: 'Imagine if your arms and legs were solid, rigid sticks—you wouldn\'t be able to wave or run! Joints are the clever meeting places where two or more bones connect, allowing your skeleton to bend, pivot, and flex smoothly.',
        question: 'What allows your stiff bones to bend and flex at places like your knees and elbows?',
        options: [
          'Stomach acid',
          'Joints where bones meet',
          'Nerve signals turning bones into liquid',
          'Air bubbles in the blood',
        ],
        correctAnswer: 1,
        whyExplanation: 'Joints serve as flexible connection points between bones that make skeletal movement possible.',
        interactionType: 'Tap-the-organ: Tap an elbow or knee joint to see how bones articulate during movement.',
      },
      {
        sceneNumber: 4,
        title: 'Bone Growth & Strengthening',
        timestamp: '2:16 – 3:00',
        secondsStart: 136,
        coreConcept: 'Bone Density & Development',
        explanation: 'As you grow from a child into a young adult, your bones grow right alongside you, becoming longer, thicker, and stronger! Nourishing your body gives your bones the strength they need to support a bigger frame and keep you ready for action.',
        question: 'What happens to your bones as you grow older?',
        options: [
          'They shrink into tiny soft pieces',
          'They grow longer, thicker, and stronger',
          'They turn into soft muscle tissue',
          'They stop supporting your body structure',
        ],
        correctAnswer: 1,
        whyExplanation: 'Developing bones gain length, density, and strength over time to support a growing body.',
        interactionType: 'Tap challenge: Slide growth tracker to watch the 3D skeleton expand and strengthen.',
      },
    ],
  },
  {
    id: 'muscular',
    levelNumber: 6,
    title: 'The Muscular System Powerhouse',
    systemName: 'MUSCULAR SYSTEM',
    accent: '#FF4D5E',
    videoSrc: '/media/video/b6-muscular.mp4',
    posterSrc: '/media/image/pulse-poster.jpg',
    rewardCoins: 150,
    badgeName: 'Flex Explorer: Muscular Master',
    scenes: [
      {
        sceneNumber: 1,
        title: 'How a Muscle Contracts and Relaxes',
        timestamp: '0:00 – 0:55',
        secondsStart: 0,
        coreConcept: 'Muscle Contraction & Shortening',
        explanation: 'Welcome back, micro-cell-sized explorer! Whenever you want to move, your brain sends a signal telling your muscles to contract—which means tighten up and pull shorter—and then relax back to their original length. This smooth tightening and relaxing motion is what powers every single bend, flex, and step you make!',
        question: 'What does a muscle do when it contracts to move a body part?',
        options: [
          'It turns into a solid bone',
          'It tightens and pulls shorter',
          'It expands like a balloon with air',
          'It melts into liquid',
        ],
        correctAnswer: 1,
        whyExplanation: 'Muscle contraction occurs when muscle fibers shorten and tighten to pull on bones or tissues.',
        interactionType: 'Tap-the-organ: Tap the muscle on screen to activate interactive contraction/relaxation model.',
      },
      {
        sceneNumber: 2,
        title: 'Muscles Working in Opposing Pairs',
        timestamp: '0:56 – 1:50',
        secondsStart: 56,
        coreConcept: 'Opposing Muscle Pair Coordination',
        explanation: 'Did you know that muscles can only pull, not push? That’s why your body uses muscles working in pairs—when one muscle contracts to pull a bone in one direction, its partner relaxes, and then they swap roles to pull it back!',
        question: 'Why do muscles work in pairs to move your limbs back and forth?',
        options: [
          'Muscles can only push bones, so two are needed to pull',
          'Muscles can only pull, so one contracts while the other relaxes',
          'One muscle holds water while the other pumps air',
          'Joints destroy muscles if they work alone',
        ],
        correctAnswer: 1,
        whyExplanation: 'Because muscles can only exert force by contracting (pulling), they must work in opposing pairs to move bones in different directions.',
        interactionType: 'Drag-to-match: Match "Contracting Bicep" with "Flexing Arm Up" and "Contracting Tricep" with "Straightening Arm Down".',
      },
      {
        sceneNumber: 3,
        title: 'Muscles and Everyday Movement/Exercise',
        timestamp: '1:51 – 2:45',
        secondsStart: 111,
        coreConcept: 'Exercise Adaptation & Strength',
        explanation: 'Whether you’re running on the playground, riding a bike, or holding a heavy book, hundreds of muscles work together to power your everyday movements! Regular exercise and physical activity keep these muscle pairs strong, flexible, and ready for action.',
        question: 'How does regular physical exercise affect your muscular system?',
        options: [
          'It turns your bones into soft tissue',
          'It helps your muscles stay strong and work together efficiently',
          'It stops your heart from pumping blood',
          'It reduces the number of muscles in your body',
        ],
        correctAnswer: 1,
        whyExplanation: 'Regular exercise builds muscle endurance and strength, helping muscles perform everyday movements efficiently.',
        interactionType: 'Tap challenge: Tap virtual fitness equipment to observe muscle pair activation.',
      },
    ],
  },
  {
    id: 'immune',
    levelNumber: 7,
    title: 'The Immune System Defense Squad',
    systemName: 'IMMUNE SYSTEM',
    accent: '#2DD4BF',
    videoSrc: '/media/video/b7-immune.mp4',
    posterSrc: '/media/image/pulse-poster.jpg',
    rewardCoins: 150,
    badgeName: 'Immune Guardian',
    scenes: [
      {
        sceneNumber: 1,
        title: 'What Germs Are (Microscopic Invaders)',
        timestamp: '0:00 – 0:45',
        secondsStart: 0,
        coreConcept: 'Viral & Bacterial Pathogen Threats',
        explanation: 'Hey there, fellow explorer! As we shrink down to micro-cell size inside the body, we can see tiny invaders called germs—like unwanted viruses and bacteria—trying to sneak in. They are so microscopic you can\'t see them with normal eyes, but down here, they stand out clearly as foreign threats!',
        question: 'What are germs inside the human body?',
        options: [
          'Helpful nutrients that fuel muscles',
          'Microscopic viral and bacterial invaders that can cause illness',
          'Specialized cells that build bones',
          'Signals sent by the brain',
        ],
        correctAnswer: 1,
        whyExplanation: 'Germs are foreign viral and bacterial threats that try to enter and disrupt the body\'s systems.',
        interactionType: 'Drag-to-Match: Classify microscopic shapes into "Germ Invaders" vs. "Healthy Body Cells".',
      },
      {
        sceneNumber: 2,
        title: 'White Blood Cells as Defenders',
        timestamp: '0:45 – 1:30',
        secondsStart: 45,
        coreConcept: 'Leukocyte Patrol & Defense',
        explanation: 'Look ahead! Those glowing, heroic cells patrolling our bloodstream are white blood cells. Think of them as the body\'s personal defense squad, constantly patrolling every pathway to protect us from harm.',
        question: 'What is the primary role of white blood cells in the body?',
        options: [
          'Carrying oxygen to the lungs',
          'Breaking down food in the stomach',
          'Defending the body against viral and bacterial threats',
          'Pumping blood through the heart',
        ],
        correctAnswer: 2,
        whyExplanation: 'White blood cells act as specialized defenders that locate and fight off invading threats.',
        interactionType: 'Tap-the-Cell Challenge: Tap patrolling white blood cells in the bloodstream to activate defensive scanners.',
      },
      {
        sceneNumber: 3,
        title: 'Fighting Off an Active Infection',
        timestamp: '1:30 – 2:30',
        secondsStart: 90,
        coreConcept: 'Phagocytosis & Infection Neutralization',
        explanation: 'Alert, team! A group of bacterial threats has entered, but our white blood cells are springing into action to surround and destroy them. By working together, your body neutralizes the infection and keeps all your vital systems running safely!',
        question: 'How does the immune system overcome an active infection?',
        options: [
          'By waiting for the invaders to leave on their own',
          'By leading white blood cells to target and eliminate the invaders',
          'By stopping all cellular transport in the blood',
          'By removing healthy tissue from the area',
        ],
        correctAnswer: 1,
        whyExplanation: 'The body responds to infections by sending white blood cells directly to defeat foreign threats.',
        interactionType: 'Drag-and-Guide Mission: Drag white blood cells to surround and neutralize incoming bacterial clusters.',
      },
      {
        sceneNumber: 4,
        title: 'How Hygiene Helps (Outer Barrier Shield)',
        timestamp: '2:30 – 3:30',
        secondsStart: 150,
        coreConcept: 'Preventive Hygiene & Outer Defense',
        explanation: 'We did it—the body is safe! But remember, keeping clean and washing your hands acts like an outer shield, stopping germs before they ever reach our internal team. Staying healthy is a team effort between your outer habits and your inner micro-defenders!',
        question: 'How does good hygiene (like handwashing) assist your body\'s immune system?',
        options: [
          'It replaces the need for white blood cells entirely',
          'It stops many germs from entering the body in the first place',
          'It speeds up the heart rate during exercise',
          'It changes how blood flows through arteries',
        ],
        correctAnswer: 1,
        whyExplanation: 'Practicing hygiene reduces the volume of germs that try to enter the body, lowering the burden on internal defenses.',
        interactionType: 'Drag-Label: Drag hygiene habits (handwashing, surface cleaning) onto Outer Barrier Shield.',
      },
    ],
  },
  {
    id: 'excretory',
    levelNumber: 8,
    title: 'The Excretory Cleanup System',
    systemName: 'EXCRETORY SYSTEM',
    accent: '#22D3EE',
    videoSrc: '/media/video/b8-excretory.mp4',
    posterSrc: '/media/image/pulse-poster.jpg',
    rewardCoins: 150,
    badgeName: 'Master Cell Explorer',
    scenes: [
      {
        sceneNumber: 1,
        title: 'Cleaning the Blood (Metabolic Waste)',
        timestamp: '0:00 – 1:00',
        secondsStart: 0,
        coreConcept: 'Metabolic Waste & Body Regulation',
        explanation: 'As micro-cell-sized explorers navigating through the body, we see our cells hard at work every second using energy and creating leftover materials called waste! If these waste products built up inside our bloodstream, they could harm our healthy tissues. That is why our body has a dedicated cleanup system to continuously identify and remove extra waste!',
        question: 'Why does the body need to remove waste products from the bloodstream?',
        options: [
          'To stop cells from making energy',
          'To prevent extra waste from building up and harming healthy tissues',
          'To change the color of our blood cells',
          'To speed up how fast our bones grow',
        ],
        correctAnswer: 1,
        whyExplanation: 'Removing leftover waste keeps the body safe, balanced, and functioning properly.',
        interactionType: 'Tap-the-Organ: Tap cell waste particles in 3D bloodstream to collect them for processing.',
      },
      {
        sceneNumber: 2,
        title: 'The Kidneys: Master Filters',
        timestamp: '1:00 – 2:15',
        secondsStart: 60,
        coreConcept: 'Renal Filtration Mechanics',
        explanation: 'Next on our journey, we arrive at two incredible bean-shaped organs called the kidneys! Acting like ultra-fine biological filters, the kidneys constantly strain our blood, separating useful nutrients to keep in circulation while filtering out unwanted waste and extra fluid.',
        question: 'What is the primary function of the kidneys when processing blood?',
        options: [
          'To pump oxygen into the lungs',
          'To filter waste and extra fluid out of the blood while retaining useful nutrients',
          'To digest solid food inside the stomach',
          'To send nerve signals directly to the brain',
        ],
        correctAnswer: 1,
        whyExplanation: 'The kidneys act as natural filters that clean the blood by removing extra fluid and waste products.',
        interactionType: 'Drag-Label: Drag Clean Blood, Filtered Waste, and Nutrients labels onto 3D kidney filter model.',
      },
      {
        sceneNumber: 3,
        title: 'The Waste Pathway to Bladder',
        timestamp: '2:15 – 3:30',
        secondsStart: 135,
        coreConcept: 'Ureter Transport & Bladder Storage',
        explanation: 'Once the kidneys filter out the unwanted waste and extra fluid, it turns into liquid waste that flows down narrow tubes toward the bladder. The bladder safely stores this fluid until the body is ready to eliminate it completely, finishing our waste removal mission!',
        question: 'Where does filtered liquid waste travel after leaving the kidneys?',
        options: [
          'It flows back into the heart to be pumped to the lungs',
          'It travels down tubes to the bladder where it is stored until elimination',
          'It turns into solid bone tissue',
          'It moves directly into the stomach to help break down food',
        ],
        correctAnswer: 1,
        whyExplanation: 'Liquid waste exits the kidneys through connecting tubes and collects in the bladder for elimination.',
        interactionType: 'Drag-to-Match: Match Kidneys, Connecting Tubes, and Bladder to their waste removal roles.',
      },
    ],
  },
];

export default function BioGameQuestSection() {
  const [activeLevelIndex, setActiveLevelIndex] = useState(0);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [gameScore, setGameScore] = useState(0);
  const [levelCompleted, setLevelCompleted] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const { addPoints, studentStats } = useNovaStore();

  const currentLevel = bioQuestLevels[activeLevelIndex];
  const currentScene = currentLevel.scenes[activeSceneIndex];

  const handleLevelSelect = (idx: number) => {
    setActiveLevelIndex(idx);
    setActiveSceneIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(false);
    setLevelCompleted(false);
    setIsPlaying(false);
  };

  const handleSceneSelect = (sceneIdx: number) => {
    setActiveSceneIndex(sceneIdx);
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(false);

    if (videoRef.current) {
      videoRef.current.currentTime = currentLevel.scenes[sceneIdx].secondsStart;
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleAnswerSubmit = (optionIdx: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIdx);
    setIsAnswered(true);

    if (optionIdx === currentScene.correctAnswer) {
      setIsCorrect(true);
      setGameScore((prev) => prev + 50);
      addPoints(50);
    } else {
      setIsCorrect(false);
    }
  };

  const handleNextScene = () => {
    if (activeSceneIndex < currentLevel.scenes.length - 1) {
      handleSceneSelect(activeSceneIndex + 1);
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
    <section id="bio-quest-game" className="relative py-28 px-6 md:px-12 bg-[#08080B] border-t border-white/05 overflow-hidden">
      {/* Background Soft Radial Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[550px] blur-[160px] pointer-events-none rounded-full transition-all duration-700 opacity-20"
        style={{ backgroundColor: currentLevel.accent }}
      />

      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <Gamepad2 className="w-5 h-5" style={{ color: currentLevel.accent }} />
              <span className="eyebrow" style={{ color: currentLevel.accent }}>
                BIOLOGY HUMAN BODY 8-UNIT VIDEO QUEST
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-white mt-3">
              PULSE: Human Body <span className="italic font-normal" style={{ color: currentLevel.accent }}>
                Micro-Cell Expeditions
              </span>
            </h2>
          </div>

          {/* Gamified Live Scoreboard */}
          <div className="flex items-center gap-4 glass-card p-4 rounded-2xl border border-white/10">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#2DD4BF]" />
              <div className="font-mono">
                <span className="text-[10px] text-[#9E9EA9] block">BIOLOGY SCORE</span>
                <span className="text-base font-semibold text-white">{gameScore} PTS</span>
              </div>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div className="flex items-center gap-2">
              <Coins className="w-5 h-5 text-[#F59E0B]" />
              <div className="font-mono">
                <span className="text-[10px] text-[#9E9EA9] block">COINS REWARD</span>
                <span className="text-base font-semibold text-white">{studentStats.coins}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Level Navigation Bar */}
        <div className="glass-pill p-2 rounded-2xl flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            {bioQuestLevels.map((lvl, idx) => (
              <button
                key={lvl.id}
                onClick={() => handleLevelSelect(idx)}
                className={`px-3 py-2 rounded-xl font-body text-xs font-semibold transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                  activeLevelIndex === idx
                    ? 'bg-white text-black shadow-lg shadow-white/10 scale-102 font-bold'
                    : 'bg-white/03 text-[#9E9EA9] hover:bg-white/08 hover:text-white'
                }`}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: lvl.accent }} />
                <span>L{lvl.levelNumber}: {lvl.systemName.split(' ')[0]}</span>
              </button>
            ))}
          </div>

          <span className="hidden lg:inline-block font-mono text-xs text-[#5C5C68] px-4">
            BIOLOGY UNIT {currentLevel.levelNumber} OF 8
          </span>
        </div>

        {/* Main Stage Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Video Explorer Stage */}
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
                    <p className="font-display text-base text-white font-medium">{currentScene.title}</p>
                    <p className="font-mono text-xs text-[#9E9EA9]">TIMESTAMP: {currentScene.timestamp}</p>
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
                    SCENE {currentScene.sceneNumber} / {currentLevel.scenes.length}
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

            {/* Scene Checkpoints Selector */}
            <div className="space-y-3">
              <span className="eyebrow text-[#5C5C68] block">SCENE CHECKPOINTS</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {currentLevel.scenes.map((scene, idx) => (
                  <button
                    key={scene.sceneNumber}
                    onClick={() => handleSceneSelect(idx)}
                    className={`p-3 rounded-xl text-left border transition-all duration-300 cursor-pointer flex flex-col justify-between h-20 ${
                      activeSceneIndex === idx
                        ? 'bg-white/10 text-white border-white/40 shadow-lg'
                        : 'bg-white/02 text-[#9E9EA9] border-white/05 hover:bg-white/05 hover:text-white'
                    }`}
                  >
                    <span className="font-mono text-[10px] block" style={{ color: currentLevel.accent }}>
                      SCENE 0{scene.sceneNumber}
                    </span>
                    <span className="font-display text-xs font-medium text-white truncate block">
                      {scene.title}
                    </span>
                    <span className="font-mono text-[9px] text-[#5C5C68]">{scene.timestamp}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Quiz & Explanation Hub */}
          <div className="lg:col-span-5 glass-card rounded-2xl p-8 border border-white/10 space-y-6 flex flex-col justify-between relative overflow-hidden">
            {levelCompleted ? (
              <div className="space-y-6 text-center py-8">
                <div className="w-20 h-20 rounded-full mx-auto bg-gradient-to-tr from-[#2DD4BF] to-[#8B5CF6] flex items-center justify-center text-black shadow-2xl animate-bounce">
                  <Award className="w-10 h-10 text-black" />
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-xs text-[#2DD4BF] uppercase tracking-wider block">
                    BIOLOGY UNIT COMPLETED!
                  </span>
                  <h3 className="font-display text-3xl font-light text-white">
                    {currentLevel.badgeName}
                  </h3>
                  <p className="font-body text-xs text-[#9E9EA9] max-w-xs mx-auto">
                    You completed all {currentLevel.scenes.length} scene checkpoints! Awarded +{currentLevel.rewardCoins} EduCoins.
                  </p>
                </div>

                <div className="pt-4 flex justify-center gap-4">
                  <button
                    onClick={() => handleLevelSelect((activeLevelIndex + 1) % bioQuestLevels.length)}
                    className="px-6 py-3 rounded-full bg-white text-black font-body text-xs font-bold hover:bg-neutral-100 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span>Next Biology Unit</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-white/08 pb-4">
                    <span className="font-mono text-xs text-[#9E9EA9] uppercase tracking-wider">
                      {currentScene.coreConcept}
                    </span>
                    <span className="font-mono text-xs text-[#2DD4BF] flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      +50 PTS
                    </span>
                  </div>

                  <div>
                    <span className="font-mono text-[10px] text-[#5C5C68] block mb-1">
                      SCENE 0{currentScene.sceneNumber} • {currentScene.timestamp}
                    </span>
                    <h3 className="font-display text-2xl text-white font-normal leading-tight">
                      {currentScene.title}
                    </h3>
                  </div>

                  {/* Kid Friendly Story Explanation */}
                  <div className="p-4 rounded-xl bg-white/03 border border-white/08 space-y-2">
                    <span className="eyebrow text-white/70 block">MICRO-EXPLORER GUIDED STORY</span>
                    <p className="font-body text-xs sm:text-sm text-white/90 leading-relaxed">
                      {currentScene.explanation}
                    </p>
                  </div>

                  {/* Interactive Question Card */}
                  <div className="p-5 rounded-xl bg-[#0D0D12] border border-white/10 space-y-4">
                    <span className="eyebrow text-[#2DD4BF] block">CHECKPOINT QUESTION</span>
                    <p className="font-body text-sm font-medium text-white">
                      {currentScene.question}
                    </p>

                    <div className="space-y-2.5">
                      {currentScene.options.map((option, optionIdx) => {
                        const isSelected = selectedOption === optionIdx;
                        const isRight = optionIdx === currentScene.correctAnswer;
                        let btnStyle = 'bg-white/05 border-white/10 text-white hover:bg-white/10';

                        if (isAnswered) {
                          if (isRight) {
                            btnStyle = 'bg-[#2DD4BF]/20 border-[#2DD4BF] text-white font-semibold';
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
                            {isAnswered && isRight && <CheckCircle2 className="w-4 h-4 text-[#2DD4BF]" />}
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation Feedback Box */}
                    {isAnswered && (
                      <div className={`p-4 rounded-xl text-xs font-body space-y-1 ${isCorrect ? 'bg-[#2DD4BF]/10 border border-[#2DD4BF]/30 text-[#2DD4BF]' : 'bg-[#FF4D5E]/10 border border-[#FF4D5E]/30 text-[#FF4D5E]'}`}>
                        <span className="font-mono font-bold block">
                          {isCorrect ? '✓ CORRECT ANSWER! (+50 PTS)' : '✕ NOT QUITE RIGHT'}
                        </span>
                        <p className="text-white/90 font-body text-[11px] leading-relaxed">
                          {currentScene.whyExplanation}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Micro-Interaction Hint */}
                  <div className="p-3 rounded-lg bg-white/02 border border-white/05 font-mono text-[11px] text-[#9E9EA9] flex items-center gap-2">
                    <Activity className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
                    <span className="truncate">{currentScene.interactionType}</span>
                  </div>
                </div>

                {/* Bottom Navigation */}
                <div className="pt-4 border-t border-white/08 flex items-center justify-between font-mono text-xs">
                  <span className="text-[#5C5C68]">
                    SCENE {activeSceneIndex + 1} OF {currentLevel.scenes.length}
                  </span>

                  <button
                    onClick={handleNextScene}
                    disabled={!isAnswered}
                    className={`px-5 py-2.5 rounded-full font-mono text-xs flex items-center gap-2 cursor-pointer transition-all ${
                      isAnswered
                        ? 'bg-white text-black font-semibold hover:bg-neutral-200'
                        : 'bg-white/05 text-[#5C5C68] border border-white/05 cursor-not-allowed'
                    }`}
                  >
                    <span>{activeSceneIndex < currentLevel.scenes.length - 1 ? 'Next Scene' : 'Finish Level'}</span>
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
