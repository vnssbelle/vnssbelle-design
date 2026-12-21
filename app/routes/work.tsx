import { Link } from 'react-router'
import { caseStudies } from '../lib/case-studies'

export const meta = () => [{ title: 'Work · vnssbelle' }]

export default function Work() {
  return (
    <div className="flow">
      <h1>Work</h1>
      {caseStudies.map((study) => (
        <article key={study.slug}>
          <h2>
            <Link to={`/work/${study.slug}`}>{study.title}</Link>
          </h2>
          <p>{study.summary}</p>
        </article>
      ))}
    </div>
  )
}
