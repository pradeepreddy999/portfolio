'use dom'

import '../../global.css'

import { EfCoreContent } from '@portfolio/content/tutorials/efcore-content'
import type { TopicProps } from './topic-frame'
import { TopicFrame } from './topic-frame'

export default function EfCoreTopic(props: TopicProps) {
  return (
    <TopicFrame {...props}>
      <EfCoreContent />
    </TopicFrame>
  )
}
