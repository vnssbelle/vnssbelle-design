import { useEffect, useState } from 'react'
import { Button } from '../Button/Button'
import { Icon } from '../Icon/Icon'
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden'

interface CopyButtonProps {
  /** What lands on the clipboard. */
  text: string
  label?: string
  /** `text` matches the links beside it. */
  variant?: 'quiet' | 'text'
}

const outcomes = { copied: 'Copied', failed: "Couldn't copy" }

/** Copies text, then says whether it worked, on screen and to screen readers. */
export function CopyButton({ text, label = 'Copy', variant = 'quiet' }: CopyButtonProps) {
  const [outcome, setOutcome] = useState<keyof typeof outcomes>()

  useEffect(() => {
    if (!outcome) return
    const timer = setTimeout(() => setOutcome(undefined), 2500)
    return () => clearTimeout(timer)
  }, [outcome])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setOutcome('copied')
    } catch {
      setOutcome('failed')
    }
  }

  const icon = <Icon name={outcome === 'copied' ? 'check' : 'copy'} />

  return (
    <>
      <Button variant={variant} onClick={copy}>
        {variant === 'quiet' && icon}
        {outcome ? outcomes[outcome] : label}
        {variant === 'text' && icon}
      </Button>
      <VisuallyHidden role="status">{outcome && outcomes[outcome]}</VisuallyHidden>
    </>
  )
}
