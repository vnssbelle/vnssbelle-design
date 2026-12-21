import { Popover } from '@base-ui/react/popover'
import { setAppearance, useAppearance } from '../../lib/theme'
import { SegmentedControl } from '../SegmentedControl/SegmentedControl'
import styles from './AppearanceMenu.module.css'

const themeOptions = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
] as const

const contrastOptions = [
  { value: 'system', label: 'System' },
  { value: 'standard', label: 'Standard' },
  { value: 'high', label: 'High' },
] as const

export function AppearanceMenu() {
  const { theme, contrast } = useAppearance()
  return (
    <Popover.Root>
      <Popover.Trigger className={styles.trigger}>
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
          <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M10 2a8 8 0 0 1 0 16Z" fill="currentColor" />
        </svg>
        <span className={styles.triggerText}>Appearance</span>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner sideOffset={8} align="end" collisionPadding={16} className={styles.positioner}>
          <Popover.Popup className={styles.popup}>
            <Popover.Title className={styles.title}>Appearance</Popover.Title>
            <SegmentedControl
              label="Theme"
              options={themeOptions}
              value={theme}
              onValueChange={(value) => setAppearance({ theme: value })}
            />
            <SegmentedControl
              label="Contrast"
              options={contrastOptions}
              value={contrast}
              onValueChange={(value) => setAppearance({ contrast: value })}
            />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
