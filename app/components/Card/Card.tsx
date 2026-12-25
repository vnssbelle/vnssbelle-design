import type { ReactNode } from 'react'
import { Link as RouterLink } from 'react-router'
import { cx } from '../../lib/cx'
import { Heading, type HeadingLevel } from '../Heading/Heading'
import { Icon } from '../Icon/Icon'
import { Tag } from '../Tag/Tag'
import { Text } from '../Text/Text'
import styles from './Card.module.css'

interface CardProps {
  title: string
  headingLevel?: HeadingLevel
  summary?: string
  tags?: readonly string[]
  /** An image or Illustration above the title. */
  media?: ReactNode
  /** Makes the whole card pressable, while screen readers still hear one tidy link. */
  to?: string
  /** For things in progress. Say what it means in the summary too. */
  dashed?: boolean
}

export function Card({ title, headingLevel = 2, summary, tags = [], media, to, dashed }: CardProps) {
  return (
    <article className={cx(styles.card, dashed && styles.dashed)}>
      {media && <div className={styles.media}>{media}</div>}
      <div className={styles.body}>
        <Heading level={headingLevel} size="xl">
          {to ? (
            <RouterLink to={to} className={styles.link}>
              {title}
              <Icon name="arrow" />
            </RouterLink>
          ) : (
            title
          )}
        </Heading>
        {summary && <Text>{summary}</Text>}
        {tags.length > 0 && (
          <ul className={styles.tags} aria-label="Tags">
            {tags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
