'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type TaskId = 'read' | 'question' | 'stars';

type ProgressState = {
  points: number;
  weeklyScore: number;
  weeklyPercent: number;
  questDone: number;
  soundOn: boolean;
  tasks: { id: TaskId; done: boolean }[];
  storyProgress: Record<string, number>;
  unlocked: string[];
  rewards: string[];
  awarded: string[];
  toggleSound: () => void;
  toggleTask: (id: TaskId) => void;
  award: (key: string, amount: number) => boolean;
  setStoryProgress: (id: string, value: number) => void;
  unlockStory: (id: string, cost: number) => boolean;
  claimReward: (id: string, cost: number) => boolean;
  reset: () => void;
};

const initial = {
  points: 420,
  weeklyScore: 720,
  weeklyPercent: 75,
  questDone: 1,
  soundOn: true,
  tasks: [
    { id: 'read' as const, done: true },
    { id: 'question' as const, done: false },
    { id: 'stars' as const, done: false },
  ],
  storyProgress: { deer: 80, friends: 100, garden: 50 },
  unlocked: ['garden', 'deer', 'bird', 'friends', 'river'],
  rewards: ['reader'],
  awarded: [] as string[],
};

function cloneInitial() {
  return {
    ...initial,
    tasks: initial.tasks.map((task) => ({ ...task })),
    storyProgress: { ...initial.storyProgress },
    unlocked: [...initial.unlocked],
    rewards: [...initial.rewards],
    awarded: [] as string[],
  };
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...cloneInitial(),
      toggleSound: () => set((state) => ({ soundOn: !state.soundOn })),
      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
        })),
      award: (key, amount) => {
        const state = get();
        if (state.awarded.includes(key)) return false;
        set({
          awarded: [...state.awarded, key],
          points: state.points + amount,
          weeklyScore: state.weeklyScore + amount,
          tasks: state.tasks.map((task) => {
            if (task.id === 'stars' && amount >= 10) return { ...task, done: true };
            if (task.id === 'question' && key.startsWith('quiz')) return { ...task, done: true };
            return task;
          }),
        });
        return true;
      },
      setStoryProgress: (id, value) =>
        set((state) => ({
          storyProgress: { ...state.storyProgress, [id]: value },
          questDone: value >= 100 ? 2 : state.questDone,
          weeklyPercent: value >= 100 && id === 'garden' ? 100 : state.weeklyPercent,
          tasks: state.tasks.map((task) => (task.id === 'read' && value >= 100 ? { ...task, done: true } : task)),
        })),
      unlockStory: (id, cost) => {
        const state = get();
        if (state.unlocked.includes(id)) return true;
        if (state.points < cost) return false;
        set({ points: state.points - cost, unlocked: [...state.unlocked, id] });
        return true;
      },
      claimReward: (id, cost) => {
        const state = get();
        if (state.rewards.includes(id)) return true;
        if (state.points < cost) return false;
        set({ points: state.points - cost, rewards: [...state.rewards, id] });
        return true;
      },
      reset: () => set(cloneInitial()),
    }),
    { name: 'shater-hassan', skipHydration: true },
  ),
);
