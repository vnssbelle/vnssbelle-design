import { workTiles } from '../../content/home'
import { site } from '../../content/site'
import { VisuallyHidden } from '../components/VisuallyHidden/VisuallyHidden'
import { WorkGrid } from '../components/WorkGrid/WorkGrid'

export const meta = () => [
  { title: `${site.name} · ${site.title}` },
  { name: 'description', content: site.summary },
]

export default function Home() {
  return (
    <>
      {/* The menu shows where you are, but screen readers expect a page title too. */}
      <VisuallyHidden as="h1">Work</VisuallyHidden>
      <WorkGrid tiles={workTiles} />
    </>
  )
}
