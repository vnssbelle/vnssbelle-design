import { setAppearance, useAppearance } from '../../lib/theme'
import { Button } from '../Button/Button'
import { Icon } from '../Icon/Icon'
import { Popover } from '../Popover/Popover'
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
    <Popover
      title="Appearance"
      align="end"
      trigger={
        <Button variant="quiet">
          <Icon name="contrast" />
          <span className={styles.triggerText}>Appearance</span>
        </Button>
      }
    >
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
    </Popover>
  )
}
