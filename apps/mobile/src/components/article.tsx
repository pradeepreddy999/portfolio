import { dedent } from '@/lib/markdown'
import { useTheme } from '@/lib/theme'
import type { ReactNode } from 'react'
import { StyleSheet, View } from 'react-native'
import MarkdownView from './dom/markdown-view'

/** Native header above a Markdown body that scrolls by itself. */
export function Article({
  header,
  content,
}: {
  header: ReactNode
  content: string
}) {
  const { scheme, colors } = useTheme()
  return (
    <View style={[styles.page, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { borderColor: colors.border }]}>
        {header}
      </View>
      <MarkdownView
        content={dedent(content)}
        theme={scheme}
        dom={{ style: { flex: 1, backgroundColor: colors.background } }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  header: {
    gap: 8,
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
})
