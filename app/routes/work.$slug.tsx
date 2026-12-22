import { findCaseStudy } from '../lib/case-studies'
import type { Route } from './+types/work.$slug'
import NotFound from './not-found'

export const meta = ({ params }: Route.MetaArgs) => {
  const study = findCaseStudy(params.slug)
  return study
    ? [
        { title: `${study.title} · Vanessabelle Vasallo` },
        { name: 'description', content: study.summary },
      ]
    : [{ title: 'Page not found · Vanessabelle Vasallo' }]
}

export default function CaseStudyPage({ params }: Route.ComponentProps) {
  const study = findCaseStudy(params.slug)
  if (!study) return <NotFound />
  const { Content } = study
  return (
    <article className="flow">
      <h1>{study.title}</h1>
      <p>{study.summary}</p>
      <p>
        {study.role}, {study.year}
      </p>
      <Content />
    </article>
  )
}
