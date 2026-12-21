import { expect, it } from 'vitest'
import { parseCaseStudyMeta } from './case-study-schema'

const valid = { title: 'T', summary: 'S', role: 'R', year: 2026 }

it('fills in defaults', () => {
  expect(parseCaseStudyMeta('a.mdx', valid)).toMatchObject({ draft: false, order: 0, tags: [] })
})

it('names the file when a field is missing or misspelled', () => {
  expect(() => parseCaseStudyMeta('a.mdx', { ...valid, title: undefined })).toThrow('a.mdx')
  expect(() => parseCaseStudyMeta('a.mdx', { ...valid, sumary: 'x' })).toThrow('sumary')
})

it('requires alt text with a cover', () => {
  expect(() => parseCaseStudyMeta('a.mdx', { ...valid, cover: '/x.png' })).toThrow('coverAlt')
})
