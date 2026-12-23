import {
  legacySlugRouteOptions,
  redirectRenamedTopic,
} from '#/lib/tutorials/redirects'
import { describe, expect, it } from 'bun:test'

function thrownBy(fn: () => unknown) {
  try {
    fn()
  } catch (error) {
    return error
  }
  throw new Error('expected a throw')
}

describe('legacySlugRouteOptions', () => {
  const { beforeLoad } = legacySlugRouteOptions('csharp')

  it('redirects the old overview URL to the new slug', () => {
    expect(
      thrownBy(() => beforeLoad({ params: { _splat: '' } })),
    ).toMatchObject({
      options: { href: '/tutorials/csharp', statusCode: 301 },
    })
  })

  it('keeps the topic part of the URL', () => {
    expect(
      thrownBy(() => beforeLoad({ params: { _splat: 't5' } })),
    ).toMatchObject({
      options: { href: '/tutorials/csharp/t5', statusCode: 301 },
    })
  })
})

describe('redirectRenamedTopic', () => {
  const renamed = { upgrade15: 'upgrade' }

  it('redirects a renamed topic id to its new id', () => {
    expect(
      thrownBy(() => redirectRenamedTopic('csharp', 'upgrade15', renamed)),
    ).toMatchObject({
      options: { href: '/tutorials/csharp/upgrade', statusCode: 301 },
    })
  })

  it('does nothing for current topic ids', () => {
    expect(() =>
      redirectRenamedTopic('csharp', 'upgrade', renamed),
    ).not.toThrow()
  })
})
