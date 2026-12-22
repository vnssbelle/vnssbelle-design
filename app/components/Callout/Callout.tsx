import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { Icon } from '../Icon/Icon'
import styles from './Callout.module.css'

interface CalloutProps {
  tone?: 'note' | 'highlight' | 'success' | 'danger'
  /** Say what it is in words, so the tone never relies on colour. */
  title: string
  children?: ReactNode
}

const icons = { note: 'info', highlight: 'spark', success: 'check', danger: 'warning' } as const

export function Callout({ tone = 'note', title, children }: CalloutProps) {
  return (
    <div className={cx(styles.callout, styles[tone])}>
      <span className={styles.icon}>
        <Icon name={icons[tone]} />
      </span>
      <div>
        <p className={styles.title}>{title}</p>
        {children}
      </div>
    </div>
  )
}
