import { create } from 'zustand';

import { STORAGE_KEYS } from '@/constants/app';
import { secureStorage } from '@/storage';

interface SessionState {
  isAuthenticated: boolean;
  isRestoring: boolean;
  restore(): Promise<void>;
  saveTokens(accessToken: string, refreshToken: string): Promise<void>;
  clear(): Promise<void>;
}

export const useSessionStore = create<SessionState>((set) => ({
  isAuthenticated: false,
  isRestoring: true,
  async restore() {
    const token = await secureStorage.get(STORAGE_KEYS.sessionToken);
    set({ isAuthenticated: token !== null, isRestoring: false });
  },
  async saveTokens(accessToken, refreshToken) {
    await Promise.all([
      secureStorage.set(STORAGE_KEYS.sessionToken, accessToken),
      secureStorage.set(STORAGE_KEYS.refreshToken, refreshToken),
    ]);
    set({ isAuthenticated: true });
  },
  async clear() {
    await Promise.all([
      secureStorage.remove(STORAGE_KEYS.sessionToken),
      secureStorage.remove(STORAGE_KEYS.refreshToken),
    ]);
    set({ isAuthenticated: false });
  },
}));
