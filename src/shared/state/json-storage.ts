import type { StateStorage } from 'zustand/middleware';

import { publicStorage } from '@/storage';

export const zustandStorage: StateStorage = {
  async getItem(name): Promise<string | null> {
    const value = await publicStorage.get<unknown>(name);
    return value === null ? null : JSON.stringify(value);
  },
  async setItem(name, value): Promise<void> {
    await publicStorage.set(name, JSON.parse(value) as unknown);
  },
  async removeItem(name): Promise<void> {
    await publicStorage.remove(name);
  },
};
