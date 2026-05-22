import { create } from "zustand";

// ─── Types ──────────────────────────────────────────────

export interface UserState {
  username: string;
  xp: number;
  level: number;
  completedFormulas: string[]; // formula IDs
}

export interface ProgressEntry {
  formulaId: string;
  attempts: number;
  bestScore: number;
  completedAt: string | null;
}

export interface LeaderboardEntry {
  username: string;
  xp: number;
  level: number;
  completedCount: number;
}

export interface VideoSyncState {
  isPlaying: boolean;
  currentTime: number;
  challengeActive: boolean;
  activeFormulaId: string | null;
}

// ─── Store Shape ────────────────────────────────────────

interface AppState {
  // User
  user: UserState;
  setUser: (user: Partial<UserState>) => void;
  addXP: (amount: number) => void;
  completeFormula: (formulaId: string) => void;

  // Progress
  progress: Record<string, ProgressEntry>;
  updateProgress: (formulaId: string, entry: Partial<ProgressEntry>) => void;

  // Leaderboard
  leaderboard: LeaderboardEntry[];
  setLeaderboard: (entries: LeaderboardEntry[]) => void;

  // Video Sync
  videoSync: VideoSyncState;
  setVideoSync: (state: Partial<VideoSyncState>) => void;
  pauseForChallenge: (formulaId: string) => void;
  resumeAfterChallenge: () => void;
}

// ─── XP → Level calculation ────────────────────────────

function calculateLevel(xp: number): number {
  // Every 500 XP = 1 level, minimum level 1
  return Math.floor(xp / 500) + 1;
}

// ─── Store ──────────────────────────────────────────────

export const useAppStore = create<AppState>((set, get) => ({
  // ── User ────────────────────────────────────────────
  user: {
    username: "",
    xp: 0,
    level: 1,
    completedFormulas: [],
  },

  setUser: (partial) =>
    set((state) => ({
      user: { ...state.user, ...partial },
    })),

  addXP: (amount) =>
    set((state) => {
      const newXP = state.user.xp + amount;
      return {
        user: {
          ...state.user,
          xp: newXP,
          level: calculateLevel(newXP),
        },
      };
    }),

  completeFormula: (formulaId) =>
    set((state) => {
      if (state.user.completedFormulas.includes(formulaId)) return state;
      return {
        user: {
          ...state.user,
          completedFormulas: [...state.user.completedFormulas, formulaId],
        },
      };
    }),

  // ── Progress ────────────────────────────────────────
  progress: {},

  updateProgress: (formulaId, entry) =>
    set((state) => ({
      progress: {
        ...state.progress,
        [formulaId]: {
          formulaId,
          attempts: 0,
          bestScore: 0,
          completedAt: null,
          ...state.progress[formulaId],
          ...entry,
        },
      },
    })),

  // ── Leaderboard ─────────────────────────────────────
  leaderboard: [],

  setLeaderboard: (entries) => set({ leaderboard: entries }),

  // ── Video Sync ──────────────────────────────────────
  videoSync: {
    isPlaying: false,
    currentTime: 0,
    challengeActive: false,
    activeFormulaId: null,
  },

  setVideoSync: (partial) =>
    set((state) => ({
      videoSync: { ...state.videoSync, ...partial },
    })),

  pauseForChallenge: (formulaId) =>
    set((state) => ({
      videoSync: {
        ...state.videoSync,
        isPlaying: false,
        challengeActive: true,
        activeFormulaId: formulaId,
      },
    })),

  resumeAfterChallenge: () =>
    set((state) => ({
      videoSync: {
        ...state.videoSync,
        isPlaying: true,
        challengeActive: false,
        activeFormulaId: null,
      },
    })),
}));
