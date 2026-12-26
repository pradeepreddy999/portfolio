import { Card, Chips, Screen, Txt } from '@/components/ui'
import { projects } from '@portfolio/content/data'
import { router } from 'expo-router'

export default function ProjectsScreen() {
  return (
    <Screen tab>
      <Txt variant="title">Projects</Txt>
      {projects.map((project) => (
        <Card
          key={project.slug}
          onPress={() =>
            router.push({
              pathname: '/projects/[slug]',
              params: { slug: project.slug },
            })
          }
        >
          <Txt variant="label">{project.title}</Txt>
          <Txt variant="small" muted>
            {project.date}
          </Txt>
          <Txt muted>{project.description}</Txt>
          <Chips items={project.tech} />
        </Card>
      ))}
    </Screen>
  )
}
