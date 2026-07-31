export type ColorSchemePreference = 'system' | 'light' | 'dark';
export type AppLanguage = 'pt-BR' | 'en-US' | 'es-ES';
export type MeasurementUnit = 'millimeter' | 'centimeter' | 'meter' | 'inch';

export interface UserSettings {
  readonly theme: ColorSchemePreference;
  readonly language: AppLanguage;
  readonly unit: MeasurementUnit;
  readonly precision: number;
  readonly enabledFeatures: readonly string[];
}
