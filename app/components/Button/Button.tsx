import type { ComponentProps } from 'react'
import { Link } from 'react-router'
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

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: ButtonProps['variant']
}

/** Looks like a Button, but goes somewhere. Use Button for things that happen in place. */
export function ButtonLink({ variant = 'primary', className, ...props }: ButtonLinkProps) {
  return <Link className={cx(styles.button, styles[variant], className)} {...props} />
}
