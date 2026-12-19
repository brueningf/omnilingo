import { create } from 'zustand';

interface AppState {
    level: number;
    streak: number;
    xp: number;

    // Actions
    addXp: (amount: number) => void;
    incrementStreak: () => void;
    setLevel: (level: number) => void;
}

export const useStore = create<AppState>((set) => ({
    level: 1,
    streak: 3,
    xp: 150,

    addXp: (amount) => set((state) => ({ xp: state.xp + amount })),
    incrementStreak: () => set((state) => ({ streak: state.streak + 1 })),
    setLevel: (level) => set({ level }),
}));
