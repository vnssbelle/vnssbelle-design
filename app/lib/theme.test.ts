import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  appearanceScript,
  contrasts,
  parseAppearance,
  resolveAppearance,
  themes,
} from './theme'

afterEach(() => vi.unstubAllGlobals())

function runScript(theme: string | null, contrast: string | null, dark: boolean, moreContrast: boolean) {
  const dataset: Record<string, string> = {}
  vi.stubGlobal('document', { documentElement: { dataset } })
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => (key === 'theme' ? theme : contrast),
  })
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('contrast') ? moreContrast : dark,
  }))
  new Function(appearanceScript)()
  return dataset
}

describe('appearance', () => {
  it('ignores unknown stored values', () => {
    expect(parseAppearance('neon', null)).toEqual({ theme: 'system', contrast: 'system' })
  })

  it('resolves the same way in the head script and the app', () => {
    for (const theme of [...themes, null, 'neon'])
      for (const contrast of [...contrasts, null, 'neon'])
        for (const dark of [true, false])
          for (const moreContrast of [true, false])
            expect(runScript(theme, contrast, dark, moreContrast)).toEqual(
              resolveAppearance(parseAppearance(theme, contrast), { dark, moreContrast }),
            )
  })
})
