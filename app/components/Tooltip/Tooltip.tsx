import { Tooltip as Base } from '@base-ui/react/tooltip'
import type { ReactElement } from 'react'
import styles from './Tooltip.module.css'

interface TooltipProps {
  /** A few words. Tooltips never appear on touch, so don't put anything essential here. */
  label: string
  /** The control being described. It needs its own accessible name. */
  children: ReactElement
  defaultOpen?: boolean
}

export function Tooltip({ label, children, defaultOpen }: TooltipProps) {
  return (
    <Base.Root defaultOpen={defaultOpen}>
      <Base.Trigger render={children} />
      <Base.Portal>
        <Base.Positioner sideOffset={8} collisionPadding={8} className={styles.positioner}>
          <Base.Popup className={styles.popup}>{label}</Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  )
}
