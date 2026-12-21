import type { MDXContent } from 'mdx/types'
import { parseCaseStudyMeta, type CaseStudyMeta } from './case-study-schema'

export interface CaseStudy extends CaseStudyMeta {
  slug: string
  Content: MDXContent
}

const modules = import.meta.glob<{ default: MDXContent; frontmatter: unknown }>(
  '/content/work/*.mdx',
  { eager: true },
)

/** Every visible case study, in display order. Drafts show only in development. */
export const caseStudies: CaseStudy[] = Object.entries(modules)
  .map(([path, module]) => ({
    ...parseCaseStudyMeta(path, module.frontmatter),
    slug: path.split('/').at(-1)!.replace(/\.mdx$/, ''),
    Content: module.default,
  }))
  .filter((study) => import.meta.env.DEV || !study.draft)
  .sort((a, b) => a.order - b.order || b.year - a.year)

export function findCaseStudy(slug: string | undefined): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug)
}
