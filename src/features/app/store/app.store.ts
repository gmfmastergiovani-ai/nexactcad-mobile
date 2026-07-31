import { create } from 'zustand';

export type AppLifecycleStatus = 'starting' | 'ready' | 'error';

interface AppState {
  status: AppLifecycleStatus;
  error: string | null;
  setReady(): void;
  setError(message: string): void;
}

export const useAppStore = create<AppState>((set) => ({
  status: 'starting',
  error: null,
  setReady: () => set({ status: 'ready', error: null }),
  setError: (message) => set({ status: 'error', error: message }),
}));
