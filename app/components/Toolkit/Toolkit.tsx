import type { ToolkitGroup } from '../../../content/home'
import { Card } from '../Card/Card'
import styles from './Toolkit.module.css'

/** Tools in groups. Cards still being learned are dashed, and say so in words. */
export function Toolkit({ groups }: { groups: readonly ToolkitGroup[] }) {
  return (
    <ul className={styles.grid}>
      {groups.map(({ title, note, tools, learning }) => (
        <li key={title} className={learning ? styles.wide : undefined}>
          <Card title={title} headingLevel={3} summary={note} tags={tools} dashed={learning} />
        </li>
      ))}
    </ul>
  )
}
