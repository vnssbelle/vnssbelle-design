import type { ComponentProps } from 'react'
import { cx } from '../../lib/cx'
import styles from './Heading.module.css'

export type HeadingLevel = 1 | 2 | 3 | 4

interface HeadingProps extends ComponentProps<'h1'> {
  /** Place in the page outline. Don't skip levels to get a smaller size. */
  level: HeadingLevel
  /** Visual size, when it should differ from the level. */
  size?: 'lg' | 'xl' | '2xl' | '3xl'
}

const sizes = { 1: '3xl', 2: '2xl', 3: 'xl', 4: 'lg' } as const

export function Heading({ level, size = sizes[level], className, ...props }: HeadingProps) {
  const Element = `h${level}` as const
  return <Element className={cx(styles.heading, styles[`size-${size}`], className)} {...props} />
}
