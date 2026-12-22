import { Card } from '../components/Card/Card'
import { caseStudies } from '../lib/case-studies'

export const meta = () => [{ title: 'Work · Vanessabelle Vasallo' }]

export default function Work() {
  return (
    <div className="flow">
      <h1>Work</h1>
      {caseStudies.map((study) => (
        <Card
          key={study.slug}
          title={study.title}
          summary={study.summary}
          tags={study.tags}
          to={`/work/${study.slug}`}
        />
      ))}
    </div>
  )
}
