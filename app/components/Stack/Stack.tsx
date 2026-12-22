import type { ComponentProps } from 'react'
import { cx } from '../../lib/cx'
import styles from './Stack.module.css'

interface StackProps extends ComponentProps<'div'> {
  as?: 'div' | 'section' | 'ul' | 'ol'
  direction?: 'column' | 'row'
  /** A step on the spacing scale. Each step is 4px. */
  gap?: 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16 | 24
  align?: 'stretch' | 'start' | 'center' | 'end'
}

/** Even space between things. Rows wrap when they run out of room. */
export function Stack({
  as = 'div',
  direction = 'column',
  gap = 4,
  align = 'stretch',
  className,
  style,
  ...props
}: StackProps) {
  // The props are the same for every allowed element.
  const Element = as as 'div'
  return (
    <Element
      className={cx(styles.stack, styles[direction], className)}
      style={{ gap: `var(--space-${gap})`, alignItems: align, ...style }}
      {...props}
    />
  )
}
