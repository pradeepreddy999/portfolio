import 'expo-sqlite/localStorage/install'

import { applyThemeSetting, readThemeSetting, useTheme } from '@/lib/theme'
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router'
import { StatusBar } from 'expo-status-bar'

// Puts Home underneath screens opened by a deep link, so Back works.
export const unstable_settings = { anchor: '(tabs)' }

applyThemeSetting(readThemeSetting())

export default function RootLayout() {
  const { scheme, colors } = useTheme()
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme

  return (
    <ThemeProvider
      value={{
        ...base,
        colors: {
          ...base.colors,
          background: colors.background,
          card: colors.background,
          text: colors.foreground,
          border: colors.border,
          primary: colors.foreground,
        },
      }}
    >
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerBackButtonDisplayMode: 'minimal' }}>
        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false, title: 'Home' }}
        />
        <Stack.Screen name="blog/index" options={{ title: 'Blog' }} />
        <Stack.Screen name="contact" options={{ title: 'Contact' }} />
      </Stack>
    </ThemeProvider>
  )
}
