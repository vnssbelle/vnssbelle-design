import type { CSSProperties } from 'react'
import { cx } from '../../lib/cx'
import styles from './JourneyGraphic.module.css'
import { cellsOf, type Picture } from './patterns'

export interface JourneyGraphicProps {
  picture: Picture
  /** Ripple into the new picture when `picture` changes. */
  animated?: boolean
}

/** A picture made of squares and circles. Decoration only: the text beside it says the same. */
export function JourneyGraphic({ picture, animated = false }: JourneyGraphicProps) {
  return (
    <div className={cx(styles.graphic, animated && styles.animated)} data-picture={picture} aria-hidden="true">
      {cellsOf(picture).map((shape, index) => (
        <span
          key={index}
          className={styles.cell}
          data-shape={shape}
          // Steps from the top left corner, which set when each shape moves.
          style={animated ? ({ '--steps': Math.floor(index / 10) + (index % 10) } as CSSProperties) : undefined}
        />
      ))}
    </div>
  )
}
