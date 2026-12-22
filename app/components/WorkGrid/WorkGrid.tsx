import { Text } from '../Text/Text'
import { cx } from '../../lib/cx'
import styles from './WorkGrid.module.css'

interface WorkGridProps {
  tiles: readonly { size: 'large' | 'tall' | 'wide' | 'small'; note: string }[]
}

/** Tiles fill the grid in order, so the order on screen is also the reading order. */
export function WorkGrid({ tiles }: WorkGridProps) {
  return (
    <ul className={styles.grid}>
      {tiles.map(({ size, note }, index) => (
        <li key={index} className={cx(styles.tile, styles[size])}>
          <Text size="sm" tone="muted">
            {note}
          </Text>
        </li>
      ))}
    </ul>
  )
}
