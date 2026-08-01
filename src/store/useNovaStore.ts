import { create } from 'zustand';

export type WorldType = 'pulse' | 'flux' | 'motion' | null;

interface NovaState {
  activeWorld: WorldType;
  setActiveWorld: (world: WorldType) => void;
  novaEngineState: {
    tutorActive: boolean;
    modality: 'visual' | 'audio' | 'text' | 'interactive';
    difficultyLevel: number; // 1 - 5
    hintsGiven: number;
    currentConcept: string;
    studentAccuracy: number; // percentage
  };
  studentStats: {
    points: number;
    coins: number;
    badgesUnlocked: string[];
    completedMissions: number;
    certificatesCount: number;
  };
  toggleTutor: () => void;
  setModality: (modality: 'visual' | 'audio' | 'text' | 'interactive') => void;
  addPoints: (pts: number) => void;
}

export const useNovaStore = create<NovaState>((set) => ({
  activeWorld: null,
  setActiveWorld: (world) => set({ activeWorld: world }),
  novaEngineState: {
    tutorActive: false,
    modality: 'visual',
    difficultyLevel: 3,
    hintsGiven: 2,
    currentConcept: 'Cellular Respiration & ATP Transfer',
    studentAccuracy: 92,
  },
  studentStats: {
    points: 1450,
    coins: 320,
    badgesUnlocked: ['Micro-Explorer', 'Reaction Master', 'Kinetic Pioneer'],
    completedMissions: 14,
    certificatesCount: 2,
  },
  toggleTutor: () =>
    set((state) => ({
      novaEngineState: {
        ...state.novaEngineState,
        tutorActive: !state.novaEngineState.tutorActive,
      },
    })),
  setModality: (modality) =>
    set((state) => ({
      novaEngineState: {
        ...state.novaEngineState,
        modality,
      },
    })),
  addPoints: (pts) =>
    set((state) => ({
      studentStats: {
        ...state.studentStats,
        points: state.studentStats.points + pts,
      },
    })),
}));
