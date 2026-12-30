import styles from './JourneyGraphic.module.css'
import { cellsOf, type Picture } from './patterns'

/** A picture made of squares and circles. Decoration only: the text beside it says the same. */
export function JourneyGraphic({ picture }: { picture: Picture }) {
  return (
    <div className={styles.graphic} aria-hidden="true">
      {cellsOf(picture).map((shape, index) => (
        <span key={index} className={styles.cell} data-shape={shape} />
      ))}
    </div>
  )
}
