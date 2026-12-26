import { Appearance, useColorScheme } from 'react-native'

// Hex versions of the tokens in @portfolio/content/theme.css.
const light = {
  background: '#ffffff',
  foreground: '#0a0a0a',
  card: '#ffffff',
  muted: '#f5f5f5',
  mutedForeground: '#737373',
  border: '#e5e5e5',
  primary: '#171717',
  primaryForeground: '#fafafa',
  success: '#059669',
}

const dark: typeof light = {
  background: '#0a0a0a',
  foreground: '#fafafa',
  card: '#171717',
  muted: '#262626',
  mutedForeground: '#a1a1a1',
  border: '#2a2a2a',
  primary: '#e5e5e5',
  primaryForeground: '#171717',
  success: '#34d399',
}

export type Scheme = 'light' | 'dark'
export type Colors = typeof light

export function useTheme(): { scheme: Scheme; colors: Colors } {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light'
  return { scheme, colors: scheme === 'dark' ? dark : light }
}

export type ThemeSetting = Scheme | 'system'

const STORAGE_KEY = 'portfolio-theme'

export function readThemeSetting(): ThemeSetting {
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored === 'light' || stored === 'dark' ? stored : 'system'
}

export function applyThemeSetting(setting: ThemeSetting) {
  Appearance.setColorScheme(setting === 'system' ? 'unspecified' : setting)
}

export function saveThemeSetting(setting: ThemeSetting) {
  localStorage.setItem(STORAGE_KEY, setting)
  applyThemeSetting(setting)
}
