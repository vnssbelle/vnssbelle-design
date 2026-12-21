import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'
import { parseCaseStudyMeta } from '../app/lib/case-study-schema.ts'

const directory = join(import.meta.dirname, '../content/work')

/** Slugs to prerender. Throws on invalid frontmatter, which fails the build. */
export function publishedSlugs(): string[] {
  return readdirSync(directory)
    .filter((file) => file.endsWith('.mdx'))
    .filter((file) => {
      const source = readFileSync(join(directory, file), 'utf8')
      const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source)?.[1] ?? ''
      return !parseCaseStudyMeta(file, parse(frontmatter)).draft
    })
    .map((file) => file.replace(/\.mdx$/, ''))
}
