import { useTheme } from '@/lib/theme'
import type { ReactNode } from 'react'
import type { TextProps } from 'react-native'
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

/** Scrolling page. Tab screens have no header, so they set `tab`. */
export function Screen({
  children,
  tab = false,
}: {
  children: ReactNode
  tab?: boolean
}) {
  const { colors } = useTheme()
  const insets = useSafeAreaInsets()
  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[
        styles.screen,
        {
          paddingTop: tab ? insets.top + 16 : 16,
          paddingBottom: insets.bottom + 32,
        },
      ]}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      {children}
    </ScrollView>
  )
}

const variants = StyleSheet.create({
  title: { fontSize: 30, fontWeight: '800', letterSpacing: -0.5 },
  heading: { fontSize: 20, fontWeight: '700' },
  label: { fontSize: 16, fontWeight: '600' },
  body: { fontSize: 15, lineHeight: 22 },
  small: { fontSize: 13, lineHeight: 18 },
})

export function Txt({
  variant = 'body',
  muted = false,
  style,
  ...props
}: TextProps & { variant?: keyof typeof variants; muted?: boolean }) {
  const { colors } = useTheme()
  return (
    <Text
      accessibilityRole={
        variant === 'title' || variant === 'heading' ? 'header' : undefined
      }
      style={[
        variants[variant],
        { color: muted ? colors.mutedForeground : colors.foreground },
        style,
      ]}
      {...props}
    />
  )
}

export function Section({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <View style={styles.section}>
      <Txt variant="heading">{title}</Txt>
      {children}
    </View>
  )
}

export function Card({
  children,
  onPress,
}: {
  children: ReactNode
  onPress?: () => void
}) {
  const { colors } = useTheme()
  const style = [
    styles.card,
    { backgroundColor: colors.card, borderColor: colors.border },
  ]
  if (!onPress) return <View style={style}>{children}</View>
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [...style, pressed && styles.pressed]}
    >
      {children}
    </Pressable>
  )
}

export function Chips({ items }: { items: Array<string> }) {
  const { colors } = useTheme()
  return (
    <View style={styles.chips}>
      {items.map((item) => (
        <View
          key={item}
          style={[styles.chip, { backgroundColor: colors.muted }]}
        >
          <Txt variant="small">{item}</Txt>
        </View>
      ))}
    </View>
  )
}

export function Button({
  label,
  onPress,
  outline = false,
  busy = false,
}: {
  label: string
  onPress: () => void
  outline?: boolean
  busy?: boolean
}) {
  const { colors } = useTheme()
  const color = outline ? colors.foreground : colors.primaryForeground
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ busy, disabled: busy }}
      disabled={busy}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: outline ? 'transparent' : colors.primary,
          borderColor: outline ? colors.border : colors.primary,
        },
        (pressed || busy) && styles.pressed,
      ]}
    >
      {busy && <ActivityIndicator size="small" color={color} />}
      <Text numberOfLines={1} style={[styles.buttonLabel, { color }]}>
        {label}
      </Text>
    </Pressable>
  )
}

export function ProgressBar({ done, total }: { done: number; total: number }) {
  const { colors } = useTheme()
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel="Tutorial progress"
      accessibilityValue={{ min: 0, max: total, now: done }}
      style={[styles.track, { backgroundColor: colors.muted }]}
    >
      <View
        style={{
          height: '100%',
          width: `${total ? (done / total) * 100 : 0}%`,
          backgroundColor: colors.success,
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { paddingHorizontal: 16, gap: 16 },
  section: { gap: 12, marginTop: 12 },
  card: {
    gap: 8,
    padding: 16,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
  },
  pressed: { opacity: 0.6 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  button: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 18,
    borderRadius: 10,
    borderWidth: 1,
  },
  buttonLabel: { fontSize: 15, fontWeight: '600', flexShrink: 1 },
  track: { height: 6, borderRadius: 3, overflow: 'hidden' },
})
