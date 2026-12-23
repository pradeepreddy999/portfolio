import { flattenTopics } from '#/lib/tutorials/shared'
import { WebApiContent, webApiNav } from '#/lib/tutorials/webapi-content'
import { render } from '@testing-library/react'
import { describe, expect, it } from 'bun:test'

describe('WebApiContent', () => {
  const topics = flattenTopics(webApiNav)

  it('has unique nav ids', () => {
    const ids = topics.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('renders a section for every nav item, in nav order', () => {
    const { container } = render(<WebApiContent />)
    const sectionIds = Array.from(container.querySelectorAll('section')).map(
      (s) => s.id,
    )

    expect(sectionIds).toEqual(topics.map((t) => t.id))
  })

  it('numbers topics sequentially', () => {
    const { container } = render(<WebApiContent />)
    const numbers = Array.from(
      container.querySelectorAll('section > h2 > span'),
    ).map((span) => span.textContent)

    expect(numbers).toEqual(
      topics.map((_, i) => String(i + 1).padStart(2, '0')),
    )
  })
})
