import type { TutorialSlug } from '@portfolio/content/tutorials'
import { markVisited } from '@portfolio/content/tutorials/progress'
import { Stack, router, useLocalSearchParams } from 'expo-router'
import { useEffect } from 'react'
import { StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { NotFound } from '@/components/not-found'
import { TopicBody } from '@/components/topic-body'
import { Button } from '@/components/ui'
import { useTheme } from '@/lib/theme'
import { findTutorial, progressKey } from '@/lib/tutorials'

export default function TopicScreen() {
  const { slug, topicId } = useLocalSearchParams<{
    slug: string
    topicId: string
  }>()
  const found = findTutorial(slug)
  const index = found?.topics.findIndex((topic) => topic.id === topicId) ?? -1
  if (!found || index < 0) return <NotFound />
  return (
    <Topic slug={found.tutorial.slug} topics={found.topics} index={index} />
  )
}

function Topic({
  slug,
  topics,
  index,
}: {
  slug: TutorialSlug
  topics: NonNullable<ReturnType<typeof findTutorial>>['topics']
  index: number
}) {
  const { colors } = useTheme()
  const insets = useSafeAreaInsets()
  const topic = topics[index]
  const total = topics.length

  useEffect(() => {
    markVisited(progressKey(slug), topic.id, total)
  }, [slug, topic.id, total])

  // Changing the param keeps the loaded web view, so moving on is instant.
  const goTo = (i: number) => router.setParams({ topicId: topics[i].id })

  return (
    <View style={[styles.page, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ title: `${index + 1} of ${total}` }} />
      <TopicBody slug={slug} topicId={topic.id} />
      <View
        style={[
          styles.footer,
          { borderColor: colors.border, paddingBottom: insets.bottom + 10 },
        ]}
      >
        <View style={styles.footerItem}>
          {index > 0 && (
            <Button outline label="Previous" onPress={() => goTo(index - 1)} />
          )}
        </View>
        <View style={styles.footerItem}>
          {index < total - 1 ? (
            <Button label="Next" onPress={() => goTo(index + 1)} />
          ) : (
            <Button label="Finish" onPress={() => router.back()} />
          )}
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  footer: {
    flexDirection: 'row',
    gap: 10,
    paddingTop: 10,
    paddingHorizontal: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  footerItem: { flex: 1 },
})
