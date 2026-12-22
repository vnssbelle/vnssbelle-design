import type { ReactNode } from 'react'
import styles from './Figure.module.css'

interface FigureProps {
  /** An `<img>` with alt text, an Illustration, or a live component. */
  children: ReactNode
  /** Adds context. Alt text describes the picture; the caption says why it matters. */
  caption?: ReactNode
}

export function Figure({ children, caption }: FigureProps) {
  return (
    <figure className={styles.figure}>
      <div className={styles.frame}>{children}</div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  )
}
