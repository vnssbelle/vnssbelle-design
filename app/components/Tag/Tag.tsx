import type { ReactNode } from 'react'
import styles from './Tag.module.css'

/** A short fact about something. Neutral on purpose: lilac would say "press me". */
export function Tag({ children }: { children: ReactNode }) {
  return <span className={styles.tag}>{children}</span>
}
