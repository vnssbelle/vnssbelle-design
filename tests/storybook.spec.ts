import { readFileSync } from 'node:fs'
import AxeBuilder from '@axe-core/playwright'
import type { Page } from '@playwright/test'
import { expect, test } from './fixtures.ts'

// Run `npm run build:storybook` first.
const index = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as {
  entries: Record<string, { id: string; type: string }>
}
const stories = Object.values(index.entries).filter(({ type }) => type === 'story')
// The a11y addon would otherwise run its own scan alongside ours.
const base = 'http://localhost:6007/iframe.html?viewMode=story&globals=a11y.manual:!true'

async function open(page: Page, id: string) {
  await page.goto(`${base}&id=${id}`)
  await expect(page.locator('.story-canvas')).toBeAttached()
}

for (const { id } of stories) {
  test(`story ${id} is accessible in every look`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      // Chrome asks for a favicon that Storybook's story frame does not have.
      if (message.type() === 'error' && !message.location().url.endsWith('/favicon.ico')) {
        errors.push(`${message.text()} ${message.location().url}`)
      }
    })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await open(page, id)
    for (const theme of ['light', 'dark']) {
      for (const contrast of ['standard', 'high']) {
        // Switch in place, as the toolbar does. Reloading each time is far slower.
        await page.evaluate((globals) => {
          const { __STORYBOOK_ADDONS_CHANNEL__: channel } = window as unknown as {
            __STORYBOOK_ADDONS_CHANNEL__: { emit(event: string, data: unknown): void }
          }
          channel.emit('updateGlobals', { globals })
        }, { theme, contrast })
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
        await expect(page.locator('html')).toHaveAttribute('data-contrast', contrast)
        const { violations } = await new AxeBuilder({ page })
          // Page-level rules that a single component cannot satisfy.
          .disableRules(['region', 'landmark-one-main', 'page-has-heading-one', 'skip-link'])
          .analyze()
        expect(violations, `${theme}, ${contrast}`).toEqual([])
      }
    }
    expect(errors).toEqual([])
  })
}

test('Dialog holds focus and returns it to its button', async ({ page }) => {
  await open(page, 'overlays-dialog--closed')
  const trigger = page.getByRole('button', { name: 'Start over' })
  await trigger.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Start over?' })
  await expect(dialog).toBeVisible()
  await expect(page.getByRole('button', { name: 'Clear answers' })).toBeFocused()
  for (let i = 0; i < 5; i++) {
    await page.keyboard.press('Tab')
    await expect(dialog.locator(':focus')).toHaveCount(1)
  }
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test('Dialog closes from its actions and its close button', async ({ page }) => {
  await open(page, 'overlays-dialog--closed')
  for (const name of ['Keep going', 'Close']) {
    await page.getByRole('button', { name: 'Start over' }).click()
    await page.getByRole('button', { name, exact: true }).click()
    await expect(page.getByRole('dialog')).toBeHidden()
  }
})

test('IconButton shows its label on focus and hides it on Escape', async ({ page }) => {
  await open(page, 'actions-iconbutton--quiet')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'Copy link' })).toBeFocused()
  const tooltip = page.getByText('Copy link', { exact: true })
  await expect(tooltip).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(tooltip).toBeHidden()
})

test('CodeBlock reports both a copy and a failure', async ({ page }) => {
  await page.addInitScript(() => {
    const state = window as unknown as { copied?: string; block?: boolean }
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text: string) => {
          if (state.block) throw new Error('blocked')
          state.copied = text
        },
      },
    })
  })
  await open(page, 'content-codeblock--default')
  await page.getByRole('button', { name: 'Copy' }).click()
  await expect(page.getByRole('status')).toHaveText('Copied')
  expect(await page.evaluate(() => (window as { copied?: string }).copied)).toContain('.primary {')
  await expect(page.getByRole('status')).toBeEmpty()
  await page.evaluate(() => Object.assign(window, { block: true }))
  await page.getByRole('button', { name: 'Copy' }).click()
  await expect(page.getByRole('status')).toHaveText("Couldn't copy")
})

test('Controls are at least 44px in both directions', async ({ page }) => {
  for (const id of ['actions-button--primary', 'actions-iconbutton--quiet', 'actions-segmentedcontrol--default']) {
    await open(page, id)
    for (const control of await page.locator('.story-canvas :is(button, [role=radio])').all()) {
      const box = (await control.boundingBox())!
      expect(box.height, id).toBeGreaterThanOrEqual(44)
      expect(box.width, id).toBeGreaterThanOrEqual(44)
    }
  }
})
