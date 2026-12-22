import type { ReactNode } from 'react'
import styles from './Icon.module.css'

// Drawn on a 20px grid with a 2px line, to sit well beside bold Figtree.
const paths = {
  arrow: <path d="M4 10h12M11 5l5 5-5 5" />,
  check: <path d="m4 10.5 4 4 8-9" />,
  close: <path d="m5 5 10 10M15 5 5 15" />,
  contrast: (
    <>
      <circle cx="10" cy="10" r="8" />
      <path d="M10 2a8 8 0 0 1 0 16Z" fill="currentColor" stroke="none" />
    </>
  ),
  copy: <path d="M7 7h10v10H7zM13 7V3H3v10h4" />,
  external: <path d="M8 4H4v12h12v-4M12 3h5v5M17 3l-8 8" />,
  info: (
    <>
      <circle cx="10" cy="10" r="8" />
      <path d="M10 9.5V14M10 6v.5" />
    </>
  ),
  spark: <path d="M10 2v5M10 13v5M2 10h5M13 10h5M5 5l2 2M13 13l2 2M15 5l-2 2M7 13l-2 2" />,
  warning: <path d="M10 2.5 18.5 17h-17ZM10 8v4M10 14v.5" />,
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof paths

interface IconProps {
  name: IconName
  /** Only when the icon stands alone. Leave out beside visible text. */
  label?: string
}

export function Icon({ name, label }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={styles.icon}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {paths[name]}
    </svg>
  )
}
