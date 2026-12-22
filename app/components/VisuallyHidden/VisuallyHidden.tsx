import type { ComponentPropsWithoutRef } from 'react'
import styles from './VisuallyHidden.module.css'

interface VisuallyHiddenProps extends Omit<ComponentPropsWithoutRef<'span'>, 'className'> {
  /** Use `h1` for a page that has no visible title. */
  as?: 'span' | 'h1'
}

/** Text for screen readers only. */
export function VisuallyHidden({ as: Element = 'span', ...props }: VisuallyHiddenProps) {
  return <Element className={styles.hidden} {...props} />
}
