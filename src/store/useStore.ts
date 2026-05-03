import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Alarm {
  id: string;
  time: string; // HH:mm format
  label: string;
  isActive: boolean;
  repeatEnabled: boolean;
  repeatDays: number[]; // 0-6 (Sun-Sat)
  snoozeEnabled: boolean;
  snoozeMinutes: number;
  ringtone: string;
  isHeavySleeper: boolean;
  heavyChallenge: 'none' | 'math' | 'qr' | 'shake';
  isTalkback: boolean;
}

export interface TimerState {
  id: string;
  duration: number; // in seconds
  remaining: number; // in seconds
  label: string;
  taskAfter: string;
  ringtone: string;
  status: 'idle' | 'running' | 'paused' | 'finished';
}

export interface WorldClock {
  id: string;
  timezone: string; // e.g., 'America/New_York'
  label: string;
}

interface AppState {
  alarms: Alarm[];
  timers: TimerState[];
  worldClocks: WorldClock[];
  trialStartDate: number | null;
  
  // Actions
  addAlarm: (alarm: Omit<Alarm, 'id'>) => void;
  updateAlarm: (id: string, alarm: Partial<Alarm>) => void;
  deleteAlarm: (id: string) => void;
  clearAllAlarms: () => void;
  
  addTimer: (timer: Omit<TimerState, 'id' | 'remaining' | 'status'>) => void;
  updateTimer: (id: string, timer: Partial<TimerState>) => void;
  deleteTimer: (id: string) => void;
  
  addWorldClock: (clock: Omit<WorldClock, 'id'>) => void;
  deleteWorldClock: (id: string) => void;
  
  startTrial: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      alarms: [
        {
          id: '1',
          time: '07:00',
          label: 'Wake Up',
          isActive: true,
          repeatEnabled: true,
          repeatDays: [1, 2, 3, 4, 5],
          snoozeEnabled: true,
          snoozeMinutes: 9,
          ringtone: 'Radar',
          isHeavySleeper: false,
          heavyChallenge: 'none',
          isTalkback: false,
        },
        {
          id: '2',
          time: '08:30',
          label: 'Gym',
          isActive: false,
          repeatEnabled: true,
          repeatDays: [1, 3, 5],
          snoozeEnabled: true,
          snoozeMinutes: 5,
          ringtone: 'Apex',
          isHeavySleeper: false,
          heavyChallenge: 'none',
          isTalkback: false,
        },
        {
          id: '3',
          time: '09:00',
          label: 'Meeting',
          isActive: false,
          repeatEnabled: false,
          repeatDays: [],
          snoozeEnabled: false,
          snoozeMinutes: 9,
          ringtone: 'Beacon',
          isHeavySleeper: false,
          heavyChallenge: 'none',
          isTalkback: false,
        }
      ],
      timers: [],
      worldClocks: [
        { id: '1', timezone: 'local', label: 'Current Location' },
        { id: '2', timezone: 'America/New_York', label: 'New York' },
        { id: '3', timezone: 'Europe/London', label: 'London' }
      ],
      trialStartDate: null,

      addAlarm: (alarm) => set((state) => ({
        alarms: [...state.alarms, { ...alarm, id: crypto.randomUUID() }]
      })),
      
      updateAlarm: (id, updatedAlarm) => set((state) => ({
        alarms: state.alarms.map(a => a.id === id ? { ...a, ...updatedAlarm } : a)
      })),
      
      deleteAlarm: (id) => set((state) => ({
        alarms: state.alarms.filter(a => a.id !== id)
      })),

      clearAllAlarms: () => set({ alarms: [] }),
      
      addTimer: (timer) => set((state) => ({
        timers: [...state.timers, { ...timer, id: crypto.randomUUID(), remaining: timer.duration, status: 'idle' }]
      })),
      
      updateTimer: (id, updatedTimer) => set((state) => ({
        timers: state.timers.map(t => t.id === id ? { ...t, ...updatedTimer } : t)
      })),
      
      deleteTimer: (id) => set((state) => ({
        timers: state.timers.filter(t => t.id !== id)
      })),
      
      addWorldClock: (clock) => set((state) => ({
        worldClocks: [...state.worldClocks, { ...clock, id: crypto.randomUUID() }]
      })),
      
      deleteWorldClock: (id) => set((state) => ({
        worldClocks: state.worldClocks.filter(c => c.id !== id)
      })),

      startTrial: () => set({ trialStartDate: Date.now() })
    }),
    {
      name: 'alarm-clock-storage-v4',
    }
  )
);
