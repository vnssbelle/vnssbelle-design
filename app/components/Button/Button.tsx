import type { ComponentProps } from 'react'
import { cx } from '../../lib/cx'
import styles from './Button.module.css'

interface ButtonProps extends ComponentProps<'button'> {
  /** One `primary` per view. `quiet` suits toolbars and small tools. */
  variant?: 'primary' | 'secondary' | 'quiet'
}

export function Button({
  variant = 'primary',
  type = 'button',
  className,
  ...props
}: ButtonProps) {
  return <button type={type} className={cx(styles.button, styles[variant], className)} {...props} />
}
