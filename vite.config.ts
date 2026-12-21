import { existsSync } from 'node:fs'
import { join } from 'node:path'
import mdx from '@mdx-js/rollup'
import { reactRouter } from '@react-router/dev/vite'
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'
import { defineConfig, type Plugin } from 'vite'

/** Make `vite preview` serve prerendered pages the way a static host does. */
const staticHostPreview: Plugin = {
  name: 'static-host-preview',
  configurePreviewServer(server) {
    server.middlewares.use((request, _response, next) => {
      const [path, query] = (request.url ?? '/').split('?')
      if (request.headers.accept?.includes('text/html')) {
        const page = join(path, 'index.html')
        const root = join(import.meta.dirname, 'build/client')
        const file = existsSync(join(root, page)) ? page : '/__spa-fallback.html'
        request.url = query ? `${file}?${query}` : file
      }
      next()
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    // MDX compiles to JSX first, so it has to run before React Router.
    {
      enforce: 'pre',
      ...mdx({ remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter] }),
    },
    reactRouter(),
    staticHostPreview,
  ],
})
