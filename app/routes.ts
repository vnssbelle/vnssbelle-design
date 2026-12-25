import { index, route, type RouteConfig } from '@react-router/dev/routes'

export default [
  index('routes/home.tsx'),
  route('work/:slug', 'routes/work.$slug.tsx'),
  route('system', 'routes/system.tsx'),
  route('journey', 'routes/journey.tsx'),
  route('about', 'routes/about.tsx'),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig
