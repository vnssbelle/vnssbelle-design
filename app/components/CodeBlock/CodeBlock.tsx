import { useEffect, useState } from 'react'
import { Button } from '../Button/Button'
import { Icon } from '../Icon/Icon'
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden'
import styles from './CodeBlock.module.css'

interface CodeBlockProps {
  code: string
  /** What the code is, such as a file name. */
  label: string
}

type CopyState = 'idle' | 'copied' | 'failed'
const messages = { idle: 'Copy', copied: 'Copied', failed: "Couldn't copy" }

export function CodeBlock({ code, label }: CodeBlockProps) {
  const [state, setState] = useState<CopyState>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timer = setTimeout(() => setState('idle'), 2500)
    return () => clearTimeout(timer)
  }, [state])

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  return (
    <div className={styles.block}>
      <div className={styles.bar}>
        <span className={styles.label}>{label}</span>
        <Button variant="quiet" onClick={copy}>
          <Icon name={state === 'copied' ? 'check' : 'copy'} />
          {messages[state]}
        </Button>
        <VisuallyHidden role="status">{state !== 'idle' && messages[state]}</VisuallyHidden>
      </div>
      {/* Focusable so that long lines can be scrolled from the keyboard. */}
      <pre className={styles.pre} tabIndex={0} role="region" aria-label={label}>
        <code>{code}</code>
      </pre>
    </div>
  )
}
