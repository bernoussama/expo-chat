/**
 * Theme Colors
 * Centralized color definitions for consistent theming across the app
 */

export const colors = {
  // Primary brand colors
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
    950: '#082f49',
  },
  
  // Dark theme specific colors
  dark: {
    bg: '#0a0a0a',
    bgSecondary: '#111111',
    bgTertiary: '#1a1a1a',
    bgQuaternary: '#262626',
    surface: '#171717',
    surfaceSecondary: '#1f1f1f',
    surfaceTertiary: '#2a2a2a',
    border: '#333333',
    borderSecondary: '#404040',
    text: '#ffffff',
    textSecondary: '#d4d4d4',
    textTertiary: '#a3a3a3',
    textQuaternary: '#737373',
  },
  
  // Chat specific colors
  chat: {
    userBg: '#0ea5e9',
    userText: '#ffffff',
    botBg: '#262626',
    botText: '#f5f5f5',
    inputBg: '#1a1a1a',
    inputBorder: '#333333',
    inputFocus: '#0ea5e9',
  },
  
  // Status colors
  success: {
    500: '#22c55e',
    600: '#16a34a',
  },
  
  warning: {
    500: '#f59e0b',
    600: '#d97706',
  },
  
  error: {
    500: '#ef4444',
    600: '#dc2626',
  },
} as const;

export type Colors = typeof colors;
