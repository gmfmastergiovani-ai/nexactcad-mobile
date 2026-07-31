import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { STORAGE_KEYS } from '@/constants/app';
import { zustandStorage } from '@/shared/state';

export interface UserProfile {
  readonly id: string;
  readonly displayName: string;
  readonly email: string;
}

interface UserState {
  profile: UserProfile | null;
  setProfile(profile: UserProfile): void;
  clearProfile(): void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      profile: null,
      setProfile: (profile) => set({ profile }),
      clearProfile: () => set({ profile: null }),
    }),
    {
      name: STORAGE_KEYS.user,
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);
