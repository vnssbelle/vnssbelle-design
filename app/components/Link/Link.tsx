import type { ComponentProps } from 'react'
import { Link as RouterLink } from 'react-router'
import { cx } from '../../lib/cx'
import { Icon } from '../Icon/Icon'
import styles from './Link.module.css'

interface LinkProps extends Omit<ComponentProps<'a'>, 'href'> {
  /** A path on this site, or a full address elsewhere. */
  to: string
}

/** Paths use the router. Full web addresses get an arrow to show they leave the site. */
export function Link({ to, className, children, ...props }: LinkProps) {
  if (/^https?:/.test(to)) {
    return (
      <a href={to} className={cx(styles.link, className)} {...props}>
        {children}
        <span className={styles.external}>
          <Icon name="external" label="(external site)" />
        </span>
      </a>
    )
  }
  if (/^(mailto|tel):|^#/.test(to)) {
    return (
      <a href={to} className={cx(styles.link, className)} {...props}>
        {children}
      </a>
    )
  }
  return (
    <RouterLink to={to} className={cx(styles.link, className)} {...props}>
      {children}
    </RouterLink>
  )
}
