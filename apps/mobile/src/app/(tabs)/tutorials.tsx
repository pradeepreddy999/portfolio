import type { Tutorial } from '@portfolio/content/tutorials'
import { tutorials } from '@portfolio/content/tutorials'
import { router } from 'expo-router'
import { Card, Chips, ProgressBar, Screen, Txt } from '@/components/ui'
import { useVisited } from '@/hooks/use-visited'

export default function TutorialsScreen() {
  return (
    <Screen tab>
      <Txt variant="title">Tutorials</Txt>
      {tutorials.map((tutorial) => (
        <TutorialCard key={tutorial.slug} tutorial={tutorial} />
      ))}
    </Screen>
  )
}

function TutorialCard({ tutorial }: { tutorial: Tutorial }) {
  const { done, total } = useVisited(tutorial.slug)
  return (
    <Card
      onPress={() =>
        router.push({
          pathname: '/tutorials/[slug]',
          params: { slug: tutorial.slug },
        })
      }
    >
      <Txt variant="label">{tutorial.title}</Txt>
      <Txt variant="small" muted>
        {tutorial.difficulty} · {tutorial.readTime} · {total} topics
      </Txt>
      <Txt muted numberOfLines={3}>
        {tutorial.excerpt}
      </Txt>
      <Chips items={tutorial.stack} />
      {done > 0 && (
        <>
          <ProgressBar done={done} total={total} />
          <Txt variant="small" muted>
            {done} of {total} visited
          </Txt>
        </>
      )}
    </Card>
  )
}
