# vnssbelle-design

Vanessabelle's portfolio, built on its own design system. The system is part of
the showcase, aimed at design systems and design engineering teams.

## The brand

*Makes systems human*: visible rigour, delivered warmly.

- **Cream holds** the page, **brown talks**, **lilac acts**, **butter glows**.
- Lilac is for things you can press, select or follow. Lilac fills always have a
  border, because lilac on cream is only 1.7:1.
- Butter is for highlights and drawings. It never means "clickable".
- Personality comes from words, drawings and motion. Layout stays calm.

## Defaults when building

- Use a component from `app/components` if one fits.
- Use roles such as `--color-action`, not raw colours or `--primitive-*`.
- Change values in `tokens/*.json`, not in `app/styles/generated` or `figma/dist`.
  Figma follows the code: `npm run figma`, then rerun the plugin.
- Give a new component a story, and a new colour pairing a line in
  `tokens/contrast-pairs.json`.
- Label placeholders clearly. Never invent projects, clients or results.

These are defaults, not laws. A one-off is fine when it makes the design better.
Keep process light: no extra tooling or checks unless asked.

## Commands

- `npm run dev`: the site. `npm run storybook`: the components.
- `npm run build`: also checks types and colour contrast.
- Browser tests, for larger visual changes rather than every edit (about 2 minutes).
  Playwright has no browser for this computer's Ubuntu, so they use Windows Chrome:

  ```sh
  npm run build:all
  CHROME_PATH="/mnt/c/Program Files/Google/Chrome/Application/chrome.exe" npm run test:e2e
  ```

## What's next

1. Case studies: page template, covers, drafts (`content/work/*.mdx`)
2. Public design system pages at `/system`
3. Polish: Home, About, README, words, drawings, motion

Older pages move to the shared components as each one is built properly.
