import { Link } from 'react-router'
import type { WorkTile } from '../../../content/home'
import { cx } from '../../lib/cx'
import { Heading } from '../Heading/Heading'
import { Text } from '../Text/Text'
import styles from './WorkGrid.module.css'

/** Tiles fill the grid in order, so the order on screen is also the reading order. */
export function WorkGrid({ tiles }: { tiles: readonly WorkTile[] }) {
  return (
    <ul className={styles.grid}>
      {tiles.map(({ size, title, note, to }, index) => (
        <li key={index} className={cx(styles.tile, styles[size])} data-follow={to && 'View project'}>
          {title && (
            <Heading level={2} size="lg">
              {to ? (
                <Link to={to} className={styles.link}>
                  {title}
                </Link>
              ) : (
                title
              )}
            </Heading>
          )}
          <Text size="sm" tone="muted">
            {note}
          </Text>
        </li>
      ))}
    </ul>
  )
}
