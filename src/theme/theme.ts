export const palette = {
  navy950: '#08111F',
  navy900: '#0D1B2A',
  navy800: '#14283D',
  cyan500: '#36C5F0',
  cyan300: '#82DDF7',
  slate400: '#8FA5B8',
  slate100: '#E7EEF4',
  white: '#FFFFFF',
  success: '#31C48D',
  warning: '#F7B955',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 14,
  lg: 22,
} as const;

export const theme = {
  colors: palette,
  spacing,
  radius,
} as const;

export type AppTheme = typeof theme;
