import { Button } from '../components/Button/Button'
import { contrastRatio } from '../lib/contrast'
import { looks, type Look, type SemanticToken } from '../styles/generated/tokens'
import styles from './system.module.css'

export const meta = () => [{ title: 'System · Vanessabelle Vasallo' }]

const panels: { look: Look; name: string; theme: string; contrast: string }[] = [
  { look: 'light', name: 'Light', theme: 'light', contrast: 'standard' },
  { look: 'dark', name: 'Dark', theme: 'dark', contrast: 'standard' },
  { look: 'light-hc', name: 'Light, high contrast', theme: 'light', contrast: 'high' },
  { look: 'dark-hc', name: 'Dark, high contrast', theme: 'dark', contrast: 'high' },
]

const swatches: { name: string; job: string; fill: SemanticToken; ink: SemanticToken }[] = [
  { name: 'Canvas', job: 'holds', fill: 'color-canvas', ink: 'color-text' },
  { name: 'Surface', job: 'lifts', fill: 'color-surface', ink: 'color-text' },
  { name: 'Lilac', job: 'acts', fill: 'color-action', ink: 'color-on-action' },
  { name: 'Butter', job: 'glows', fill: 'color-highlight', ink: 'color-on-highlight' },
]

export default function System() {
  return (
    <div className="flow">
      <h1>Colour has a budget.</h1>
      <p>
        Cream holds the page, brown does the talking, lilac acts and butter glows. Here is
        the same small set of parts in all four looks.
      </p>
      <div className={styles.panels}>
        {panels.map(({ look, name, theme, contrast }) => (
          <section
            key={look}
            className={styles.panel}
            data-theme={theme}
            data-contrast={contrast}
            aria-label={name}
          >
            <p className={styles.eyebrow}>{name}</p>
            <h2>
              Rigour, <mark className={styles.mark}>delivered warmly</mark>
            </h2>
            <p>
              Body text is set in Figtree, with <a href="#main">links in lilac</a>.
            </p>
            <p className={styles.muted}>Quieter text for captions and details.</p>
            <div className={styles.actions}>
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
            </div>
            <ul className={styles.swatches}>
              {swatches.map((swatch) => (
                <li
                  key={swatch.name}
                  style={{
                    background: `var(--${swatch.fill})`,
                    color: `var(--${swatch.ink})`,
                  }}
                >
                  <strong>
                    {swatch.name} {swatch.job}
                  </strong>
                  <span>
                    {contrastRatio(looks[look][swatch.fill], looks[look][swatch.ink]).toFixed(1)}
                    :1
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
