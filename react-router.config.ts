import type { Config } from '@react-router/dev/config'
import { publishedSlugs } from './scripts/published-slugs.ts'

export default {
  ssr: false,
  prerender: ({ getStaticPaths }) => [
    ...getStaticPaths(),
    ...publishedSlugs().map((slug) => `/work/${slug}`),
  ],
} satisfies Config
