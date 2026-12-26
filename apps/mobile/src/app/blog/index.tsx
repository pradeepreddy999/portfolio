import { Card, Screen, Txt } from '@/components/ui'
import { blogPosts } from '@portfolio/content/blog'
import { router } from 'expo-router'

export default function BlogScreen() {
  return (
    <Screen>
      {blogPosts.map((post) => (
        <Card
          key={post.slug}
          onPress={() =>
            router.push({
              pathname: '/blog/[slug]',
              params: { slug: post.slug },
            })
          }
        >
          <Txt variant="label">{post.title}</Txt>
          <Txt variant="small" muted>
            {post.category} · {post.date} · {post.readTime}
          </Txt>
          <Txt muted>{post.excerpt}</Txt>
        </Card>
      ))}
    </Screen>
  )
}
