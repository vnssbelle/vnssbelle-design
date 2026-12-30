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
  // The star from the logo, with a finer line so its points stay sharp.
  spark: (
    <path
      d="M14.2 5.9C14.2 5.9 11.9 8.2 11.9 9.9C12 11.7 14.6 13.7 14.6 13.7C14.6 13.7 12.1 11.6 10.1 11.7C8.1 11.8 5.8 14.1 5.8 14.1C5.8 14.1 8.1 11.8 8.1 10.1C8 8.3 5.4 6.3 5.4 6.3C5.4 6.3 7.9 8.4 9.9 8.3C11.9 8.2 14.2 5.9 14.2 5.9ZM10 1.4C10 1.4 10 6.2 11.3 8.1C12.6 10 15.9 10 15.9 10C15.9 10 12.6 10 11.3 11.9C10 13.8 10 18.6 10 18.6C10 18.6 10 13.8 8.7 11.9C7.4 10 4.1 10 4.1 10C4.1 10 7.4 10 8.7 8.1C10 6.2 10 1.4 10 1.4Z"
      fill="currentColor"
      strokeWidth="1"
    />
  ),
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
