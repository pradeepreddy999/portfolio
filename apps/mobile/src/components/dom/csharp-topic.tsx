'use dom'

import '../../global.css'

import { CsharpContent } from '@portfolio/content/tutorials/csharp-content'
import type { TopicProps } from './topic-frame'
import { TopicFrame } from './topic-frame'

export default function CsharpTopic(props: TopicProps) {
  return (
    <TopicFrame {...props}>
      <CsharpContent />
    </TopicFrame>
  )
}
