import { useSyncExternalStore } from 'react'

export const themes = ['system', 'light', 'dark'] as const
export const contrasts = ['system', 'standard', 'high'] as const
export type Theme = (typeof themes)[number]
export type Contrast = (typeof contrasts)[number]
export interface Appearance {
  theme: Theme
  contrast: Contrast
}

const defaults: Appearance = { theme: 'system', contrast: 'system' }
const darkQuery = '(prefers-color-scheme: dark)'
const contrastQuery = '(prefers-contrast: more)'

/**
 * Runs in <head> before first paint, so it must stay a self-contained string.
 * It mirrors `resolveAppearance`; theme.test.ts keeps the two in step.
 */
export const appearanceScript = `(function () {
  var theme, contrast
  try {
    theme = localStorage.getItem('theme')
    contrast = localStorage.getItem('contrast')
  } catch (e) {}
  if (theme !== 'light' && theme !== 'dark') theme = matchMedia('${darkQuery}').matches ? 'dark' : 'light'
  if (contrast !== 'standard' && contrast !== 'high') contrast = matchMedia('${contrastQuery}').matches ? 'high' : 'standard'
  document.documentElement.dataset.theme = theme
  document.documentElement.dataset.contrast = contrast
})()`

export function parseAppearance(
  theme: string | null,
  contrast: string | null,
): Appearance {
  return {
    theme: themes.find((value) => value === theme) ?? defaults.theme,
    contrast: contrasts.find((value) => value === contrast) ?? defaults.contrast,
  }
}

export function resolveAppearance(
  { theme, contrast }: Appearance,
  system: { dark: boolean; moreContrast: boolean },
) {
  return {
    theme: theme === 'system' ? (system.dark ? 'dark' : 'light') : theme,
    contrast:
      contrast === 'system' ? (system.moreContrast ? 'high' : 'standard') : contrast,
  }
}

let current: Appearance | undefined
const listeners = new Set<() => void>()

function read(): Appearance {
  try {
    return parseAppearance(
      localStorage.getItem('theme'),
      localStorage.getItem('contrast'),
    )
  } catch {
    // Storage can be blocked. The choice then lasts for this visit only.
    return current ?? defaults
  }
}

function getSnapshot(): Appearance {
  return (current ??= read())
}

function apply() {
  const resolved = resolveAppearance(getSnapshot(), {
    dark: matchMedia(darkQuery).matches,
    moreContrast: matchMedia(contrastQuery).matches,
  })
  Object.assign(document.documentElement.dataset, resolved)
}

export function setAppearance(change: Partial<Appearance>) {
  current = { ...getSnapshot(), ...change }
  try {
    localStorage.setItem('theme', current.theme)
    localStorage.setItem('contrast', current.contrast)
  } catch {
    // See read().
  }
  apply()
  listeners.forEach((listener) => listener())
}

function onStorage() {
  current = read()
  apply()
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    matchMedia(darkQuery).addEventListener('change', apply)
    matchMedia(contrastQuery).addEventListener('change', apply)
    window.addEventListener('storage', onStorage)
  }
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) {
      matchMedia(darkQuery).removeEventListener('change', apply)
      matchMedia(contrastQuery).removeEventListener('change', apply)
      window.removeEventListener('storage', onStorage)
    }
  }
}

export function useAppearance(): Appearance {
  return useSyncExternalStore(subscribe, getSnapshot, () => defaults)
}
