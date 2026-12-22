import type { ReactNode } from 'react'
import styles from './Illustration.module.css'

interface IllustrationProps {
  /** What the drawing shows. Pass "" if it is only decoration. */
  alt: string
  /**
   * An inline `<svg>`. Colour it with `var(--ink)`, `var(--paper)`,
   * `var(--lilac)` and `var(--butter)` so it follows every look.
   * Without one, a labelled placeholder holds the space.
   */
  children?: ReactNode
  ratio?: '1 / 1' | '4 / 3' | '16 / 9'
}

export function Illustration({ alt, children, ratio = '4 / 3' }: IllustrationProps) {
  if (!children) {
    return (
      <div className={styles.placeholder} style={{ aspectRatio: ratio }}>
        <span>Drawing to come{alt && `: ${alt}`}</span>
      </div>
    )
  }
  return (
    <div
      className={styles.drawing}
      style={{ aspectRatio: ratio }}
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
    >
      {children}
    </div>
  )
}
