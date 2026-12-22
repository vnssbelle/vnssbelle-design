import { Dialog as Base } from '@base-ui/react/dialog'
import type { ReactElement, ReactNode } from 'react'
import { Button } from '../Button/Button'
import { Icon } from '../Icon/Icon'
import styles from './Dialog.module.css'

interface DialogProps {
  /** The button that opens it. Focus returns here on close. */
  trigger: ReactElement
  title: string
  description?: string
  children?: ReactNode
  /** Buttons for the end of the dialog. Wrap any that close it in `DialogClose`. */
  actions?: ReactNode
  defaultOpen?: boolean
}

/** Holds focus until it is answered or dismissed. Use sparingly. */
export function Dialog({
  trigger,
  title,
  description,
  children,
  actions,
  defaultOpen,
}: DialogProps) {
  return (
    <Base.Root defaultOpen={defaultOpen}>
      <Base.Trigger render={trigger} />
      <Base.Portal>
        <Base.Backdrop className={styles.backdrop} />
        <Base.Viewport className={styles.viewport}>
          <Base.Popup className={styles.popup}>
            <Base.Title className={styles.title}>{title}</Base.Title>
            {description && (
              <Base.Description className={styles.description}>{description}</Base.Description>
            )}
            {children}
            {actions && <div className={styles.actions}>{actions}</div>}
            {/*
              Last in the DOM so that opening focuses the content or actions first.
              Not an IconButton: Escape would close its tooltip instead of the dialog.
            */}
            <Base.Close
              render={
                <Button variant="quiet" aria-label="Close" className={styles.close}>
                  <Icon name="close" />
                </Button>
              }
            />
          </Base.Popup>
        </Base.Viewport>
      </Base.Portal>
    </Base.Root>
  )
}

/** Makes the button inside it close the dialog. */
export function DialogClose({ children }: { children: ReactElement }) {
  return <Base.Close render={children} />
}
