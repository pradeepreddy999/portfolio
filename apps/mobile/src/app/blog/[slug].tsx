import { blogPosts } from '@portfolio/content/blog'
import { Stack, useLocalSearchParams } from 'expo-router'
import { Article } from '@/components/article'
import { NotFound } from '@/components/not-found'
import { Txt } from '@/components/ui'

export default function BlogPostScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>()
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) return <NotFound />

  return (
    <>
      <Stack.Screen options={{ title: post.category }} />
      <Article
        header={
          <>
            <Txt variant="heading">{post.title}</Txt>
            <Txt variant="small" muted>
              {post.date} · {post.readTime}
            </Txt>
          </>
        }
        content={post.content}
      />
    </>
  )
}
