import { cx } from '../../lib/cx'
import type { ComponentProps } from 'react'
import { Button } from '../Button/Button'
import { Icon, type IconName } from '../Icon/Icon'
import { Tooltip } from '../Tooltip/Tooltip'
import styles from './IconButton.module.css'

interface IconButtonProps extends Omit<ComponentProps<typeof Button>, 'children' | 'aria-label'> {
  icon: IconName
  /** Required. Names the button for screen readers and shows as a tooltip. */
  label: string
}

export function IconButton({
  icon,
  label,
  variant = 'quiet',
  className,
  ...props
}: IconButtonProps) {
  return (
    <Tooltip label={label}>
      <Button
        variant={variant}
        aria-label={label}
        className={cx(styles.iconButton, className)}
        {...props}
      >
        <Icon name={icon} />
      </Button>
    </Tooltip>
  )
}
