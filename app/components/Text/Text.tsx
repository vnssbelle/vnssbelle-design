import type { ComponentProps } from 'react'
import { cx } from '../../lib/cx'
import styles from './Text.module.css'

interface TextProps extends ComponentProps<'p'> {
  /** The element to render. Use `span` inside other text. */
  as?: 'p' | 'span' | 'div'
  size?: 'sm' | 'md' | 'lg'
  tone?: 'default' | 'muted' | 'danger' | 'success'
  weight?: 'regular' | 'bold'
}

export function Text({
  as: Element = 'p',
  size = 'md',
  tone = 'default',
  weight = 'regular',
  className,
  ...props
}: TextProps) {
  return (
    <Element
      className={cx(styles[size], styles[tone], weight === 'bold' && styles.bold, className)}
      {...props}
    />
  )
}
