import { getProject } from '@portfolio/content/data'
import { Stack, useLocalSearchParams } from 'expo-router'
import { Article } from '@/components/article'
import { NotFound } from '@/components/not-found'
import { Button, Chips, Txt } from '@/components/ui'
import { openWebPage } from '@/lib/links'

export default function ProjectScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>()
  const project = getProject(slug)
  if (!project) return <NotFound />
  const { githubUrl, demoUrl } = project

  return (
    <>
      <Stack.Screen options={{ title: 'Project' }} />
      <Article
        header={
          <>
            <Txt variant="heading">{project.title}</Txt>
            <Txt variant="small" muted>
              {project.date}
            </Txt>
            <Chips items={project.tech} />
            {githubUrl && (
              <Button
                label="View source"
                onPress={() => void openWebPage(githubUrl)}
              />
            )}
            {demoUrl && (
              <Button
                outline
                label="Live demo"
                onPress={() => void openWebPage(demoUrl)}
              />
            )}
          </>
        }
        content={project.content}
      />
    </>
  )
}
