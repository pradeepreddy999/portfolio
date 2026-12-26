import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CsharpContent } from './csharp-content'
import { flattenTopics } from './nav'
import { csharpNav } from './nav/csharp'

describe('CsharpContent', () => {
  const topics = flattenTopics(csharpNav)

  it('has unique nav ids', () => {
    const ids = topics.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('renders a section for every nav item, in nav order', () => {
    const { container } = render(<CsharpContent />)
    const sectionIds = Array.from(container.querySelectorAll('section')).map(
      (s) => s.id,
    )

    expect(sectionIds).toEqual(topics.map((t) => t.id))
  })

  it('numbers topics sequentially', () => {
    const { container } = render(<CsharpContent />)
    const numbers = Array.from(
      container.querySelectorAll('section > h2 > span'),
    ).map((span) => span.textContent)

    expect(numbers).toEqual(
      topics.map((_, i) => String(i + 1).padStart(2, '0')),
    )
  })
})
