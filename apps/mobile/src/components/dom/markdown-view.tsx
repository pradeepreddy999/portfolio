'use dom'

import '../../global.css'

import type { DOMProps } from 'expo/dom'
import Markdown from 'react-markdown'
import { useDocumentTheme } from './use-document-theme'

export default function MarkdownView({
  content,
  theme,
}: {
  content: string
  theme: 'light' | 'dark'
  dom?: DOMProps
}) {
  useDocumentTheme(theme)
  return (
    <div className="prose prose-gray w-full max-w-none min-w-0 px-4 py-5 dark:prose-invert">
      <Markdown>{content}</Markdown>
    </div>
  )
}
