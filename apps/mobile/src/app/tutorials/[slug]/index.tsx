import { NotFound } from '@/components/not-found'
import {
  Button,
  Chips,
  ProgressBar,
  Screen,
  Section,
  Txt,
} from '@/components/ui'
import { useVisited } from '@/hooks/use-visited'
import { useTheme } from '@/lib/theme'
import { findTutorial, progressKey } from '@/lib/tutorials'
import type { TutorialSlug } from '@portfolio/content/tutorials'
import { resetProgress } from '@portfolio/content/tutorials/progress'
import { Stack, router, useLocalSearchParams } from 'expo-router'
import { Alert, Pressable, StyleSheet, View } from 'react-native'

export default function TutorialScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>()
  const found = findTutorial(slug)
  return found ? (
    <Overview slug={found.tutorial.slug} {...found} />
  ) : (
    <NotFound />
  )
}

function Overview({
  slug,
  tutorial,
  meta,
  topics,
}: { slug: TutorialSlug } & NonNullable<ReturnType<typeof findTutorial>>) {
  const { colors } = useTheme()
  const { visited, done, total } = useVisited(slug)
  const next = topics.find((topic) => !visited.has(topic.id))

  const openTopic = (topicId: string) =>
    router.push({
      pathname: '/tutorials/[slug]/[topicId]',
      params: { slug, topicId },
    })

  const confirmReset = () =>
    Alert.alert(
      'Reset progress?',
      'All topics will be marked as not visited.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => resetProgress(progressKey(slug)),
        },
      ],
    )

  return (
    <Screen>
      <Stack.Screen options={{ title: meta.eyebrow }} />
      <Txt variant="title">{tutorial.title}</Txt>
      <Txt variant="small" muted>
        {tutorial.difficulty} · {tutorial.readTime} · Updated {tutorial.date}
      </Txt>
      <Chips items={tutorial.stack} />
      <Txt muted>{tutorial.excerpt}</Txt>

      {done > 0 && (
        <View style={styles.progress}>
          <View style={styles.progressRow}>
            <Txt variant="small" muted>
              {done} of {total} topics visited
            </Txt>
            <Pressable
              accessibilityRole="button"
              hitSlop={12}
              onPress={confirmReset}
            >
              <Txt variant="small">Reset progress</Txt>
            </Pressable>
          </View>
          <ProgressBar done={done} total={total} />
        </View>
      )}
      <Button
        label={
          done === 0
            ? 'Start tutorial'
            : next
              ? `Continue: ${next.label}`
              : 'Review from the start'
        }
        onPress={() => openTopic((next ?? topics[0]).id)}
      />

      {meta.nav.map((group) => (
        <Section key={group.title} title={group.title}>
          <View>
            {group.items.map((item) => (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                accessibilityLabel={
                  visited.has(item.id) ? `${item.label}, visited` : item.label
                }
                onPress={() => openTopic(item.id)}
                style={({ pressed }) => [
                  styles.topic,
                  { borderColor: colors.border },
                  pressed && styles.pressed,
                ]}
              >
                <Txt style={styles.topicLabel}>{item.label}</Txt>
                {visited.has(item.id) && (
                  <Txt style={{ color: colors.success }}>✓</Txt>
                )}
              </Pressable>
            ))}
          </View>
        </Section>
      ))}
    </Screen>
  )
}

const styles = StyleSheet.create({
  progress: { gap: 8 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between' },
  topic: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  topicLabel: { flex: 1 },
  pressed: { opacity: 0.6 },
})
