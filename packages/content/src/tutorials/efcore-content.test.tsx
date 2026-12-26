import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { EfCoreContent } from './efcore-content'
import { flattenTopics } from './nav'
import { efCoreNav } from './nav/efcore'

describe('EfCoreContent', () => {
  const topics = flattenTopics(efCoreNav)

  it('has unique nav ids', () => {
    const ids = topics.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('renders a section for every nav item, in nav order', () => {
    const { container } = render(<EfCoreContent />)
    const sectionIds = Array.from(container.querySelectorAll('section')).map(
      (s) => s.id,
    )

    expect(sectionIds).toEqual(topics.map((t) => t.id))
  })

  it('numbers topics sequentially', () => {
    const { container } = render(<EfCoreContent />)
    const numbers = Array.from(
      container.querySelectorAll('section > h2 > span'),
    ).map((span) => span.textContent)

    expect(numbers).toEqual(
      topics.map((_, i) => String(i + 1).padStart(2, '0')),
    )
  })
})
