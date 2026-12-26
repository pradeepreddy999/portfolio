import { TopicFilterContext } from '@portfolio/content/tutorials/primitives'
import type { DOMProps } from 'expo/dom'
import * as React from 'react'
import { useDocumentTheme } from './use-document-theme'

// Everything here crosses the bridge to the web view, so it must be serializable.
export interface TopicProps {
  topicId: string
  theme: 'light' | 'dark'
  dom?: DOMProps
}

export function TopicFrame({
  topicId,
  theme,
  children,
}: TopicProps & { children: React.ReactNode }) {
  useDocumentTheme(theme)
  React.useEffect(() => window.scrollTo(0, 0), [topicId])

  return (
    // Expo's root element is a flex container; without min-w-0 long code lines
    // would widen the page instead of scrolling in their own box.
    <main className="w-full min-w-0 px-4 py-5 wrap-break-word">
      <TopicFilterContext.Provider value={topicId}>
        {children}
      </TopicFilterContext.Provider>
    </main>
  )
}
