import { Card, Screen, Section, Txt } from '@/components/ui'
import { openWebPage } from '@/lib/links'
import type { ThemeSetting } from '@/lib/theme'
import { readThemeSetting, saveThemeSetting, useTheme } from '@/lib/theme'
import { resume, socialLinks } from '@portfolio/content/resume-data'
import { router } from 'expo-router'
import { useState } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'

export default function MoreScreen() {
  return (
    <Screen tab>
      <Txt variant="title">More</Txt>
      <Card onPress={() => router.push('/blog')}>
        <Txt variant="label">Blog</Txt>
        <Txt muted>Notes on building for the web.</Txt>
      </Card>
      <Card onPress={() => router.push('/contact')}>
        <Txt variant="label">Contact</Txt>
        <Txt muted>{resume.email}</Txt>
      </Card>

      <Section title="Theme">
        <ThemePicker />
      </Section>

      <Section title="Elsewhere">
        {socialLinks.map((link) => (
          <Card key={link.name} onPress={() => void openWebPage(link.href)}>
            <Txt variant="label">{link.name}</Txt>
          </Card>
        ))}
      </Section>
    </Screen>
  )
}

const options: Array<{ value: ThemeSetting; label: string }> = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
]

function ThemePicker() {
  const { colors } = useTheme()
  const [setting, setSetting] = useState(readThemeSetting)
  return (
    <View
      accessibilityRole="radiogroup"
      style={[styles.picker, { backgroundColor: colors.muted }]}
    >
      {options.map(({ value, label }) => {
        const selected = value === setting
        return (
          <Pressable
            key={value}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            onPress={() => {
              saveThemeSetting(value)
              setSetting(value)
            }}
            style={[
              styles.option,
              selected && { backgroundColor: colors.background },
            ]}
          >
            <Txt variant="small" muted={!selected}>
              {label}
            </Txt>
          </Pressable>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  picker: { flexDirection: 'row', padding: 4, borderRadius: 10 },
  option: {
    flex: 1,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 7,
  },
})
