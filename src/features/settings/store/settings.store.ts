import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { STORAGE_KEYS } from '@/constants/app';
import { zustandStorage } from '@/shared/state';
import type {
  AppLanguage,
  ColorSchemePreference,
  MeasurementUnit,
  UserSettings,
} from '@/types/settings';

const defaultSettings: UserSettings = {
  theme: 'system',
  language: 'pt-BR',
  unit: 'millimeter',
  precision: 2,
  enabledFeatures: [],
};

interface SettingsState extends UserSettings {
  setTheme(theme: ColorSchemePreference): void;
  setLanguage(language: AppLanguage): void;
  setUnit(unit: MeasurementUnit): void;
  setPrecision(precision: number): void;
  reset(): void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...defaultSettings,
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      setUnit: (unit) => set({ unit }),
      setPrecision: (precision) => set({ precision: Math.max(0, Math.min(8, precision)) }),
      reset: () => set(defaultSettings),
    }),
    {
      name: STORAGE_KEYS.settings,
      storage: createJSONStorage(() => zustandStorage),
      partialize: ({ theme, language, unit, precision, enabledFeatures }) => ({
        theme,
        language,
        unit,
        precision,
        enabledFeatures,
      }),
    },
  ),
);
