import { CopyButton } from '../CopyButton/CopyButton'
import styles from './CodeBlock.module.css'

interface CodeBlockProps {
  code: string
  /** What the code is, such as a file name. */
  label: string
}

export function CodeBlock({ code, label }: CodeBlockProps) {
  return (
    <div className={styles.block}>
      <div className={styles.bar}>
        <span className={styles.label}>{label}</span>
        <CopyButton text={code} />
      </div>
      {/* Focusable so that long lines can be scrolled from the keyboard. */}
      <pre className={styles.pre} tabIndex={0} role="region" aria-label={label}>
        <code>{code}</code>
      </pre>
    </div>
  )
}
