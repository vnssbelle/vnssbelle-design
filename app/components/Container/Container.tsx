import type { ComponentProps } from 'react'
import { cx } from '../../lib/cx'
import styles from './Container.module.css'

interface ContainerProps extends ComponentProps<'div'> {
  /** `page` for layouts, `prose` for comfortable reading. */
  width?: 'page' | 'prose'
}

export function Container({ width = 'page', className, ...props }: ContainerProps) {
  return <div className={cx(styles.container, styles[width], className)} {...props} />
}
