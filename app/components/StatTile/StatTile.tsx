import styles from './StatTile.module.css'

interface StatTileProps {
  value: string
  label: string
}

/** One number worth remembering. Butter, because it glows but can't be pressed. */
export function StatTile({ value, label }: StatTileProps) {
  return (
    <p className={styles.tile}>
      <strong className={styles.value}>{value}</strong> <span>{label}</span>
    </p>
  )
}
