import AxeBuilder from '@axe-core/playwright'
import { expect, test } from './fixtures.ts'

const routes = ['/', '/work', '/work/sample-study', '/system', '/contact']
const looks = [
  { colorScheme: 'light', contrast: 'no-preference' },
  { colorScheme: 'dark', contrast: 'no-preference' },
  { colorScheme: 'light', contrast: 'more' },
  { colorScheme: 'dark', contrast: 'more' },
] as const

for (const look of looks) {
  for (const route of routes) {
    test(`${route} is accessible in ${look.colorScheme}, contrast ${look.contrast}`, async ({ page }) => {
      const errors: string[] = []
      page.on('pageerror', (error) => errors.push(error.message))
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text())
      })
      await page.emulateMedia({ ...look, reducedMotion: 'reduce' })
      await page.goto(route)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      // Make sure the scan really covers the look it claims to.
      const html = page.locator('html')
      await expect(html).toHaveAttribute('data-theme', look.colorScheme)
      await expect(html).toHaveAttribute('data-contrast', look.contrast === 'more' ? 'high' : 'standard')
      await page.getByRole('button', { name: 'Appearance' }).click()
      await expect(page.getByRole('dialog')).toBeVisible()
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
      await page.keyboard.press('Escape')
      await expect(page.getByRole('dialog')).toBeHidden()
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
      expect(errors).toEqual([])
    })
  }
}

test('settings work by keyboard and survive a reload without a flash', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  const html = page.locator('html')
  await page.getByRole('button', { name: 'Appearance' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('radiogroup', { name: 'Theme' })).toBeVisible()
  await page.getByRole('radio', { name: 'System' }).first().focus()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowRight')
  await expect(html).toHaveAttribute('data-theme', 'dark')
  await page.keyboard.press('Tab')
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowRight')
  await expect(html).toHaveAttribute('data-contrast', 'high')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Appearance' })).toBeFocused()

  // Block the app bundle: only the inline head script can set the look now.
  await page.route('**/*.js', (route) => route.abort())
  await page.reload()
  await expect(html).toHaveAttribute('data-theme', 'dark')
  await expect(html).toHaveAttribute('data-contrast', 'high')
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(0, 0, 0)')
})

test('system settings are followed live', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', contrast: 'no-preference' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Appearance' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.emulateMedia({ colorScheme: 'dark', contrast: 'more' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(page.locator('html')).toHaveAttribute('data-contrast', 'high')
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false, colorScheme: 'dark' })
  test('the system look and page content still arrive', async ({ page }) => {
    await page.goto('/work/sample-study/')
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(33, 24, 19)')
    await expect(page.getByRole('heading', { name: 'The problem' })).toBeVisible()
  })
})

test('unknown addresses show the not-found page', async ({ page }) => {
  for (const path of ['/nope', '/work/nope']) {
    await page.goto(path)
    await expect(page.getByRole('heading', { name: 'wandered off' })).toBeVisible()
  }
})

test('the skip link is first and moves focus to the content', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
})

for (const width of [320, 360, 768, 1024, 1280]) {
  test(`nothing overflows sideways at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    for (const route of routes) {
      await page.goto(route)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      )
      expect(overflow, route).toBeLessThanOrEqual(0)
    }
  })
}

test('the sidebar stays in view on desktop and the top bar does on a phone', async ({ page }) => {
  for (const viewport of [
    { width: 1280, height: 500 },
    { width: 390, height: 500 },
  ]) {
    await page.setViewportSize(viewport)
    await page.goto('/system')
    // Over the page itself: in a window this short, the sidebar scrolls separately.
    await page.mouse.move(viewport.width - 50, 300)
    await page.mouse.wheel(0, 700)
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(300)
    await expect(page.getByRole('link', { name: 'Vanessabelle Vasallo' })).toBeInViewport()
    await expect(page.getByRole('banner')).toBeInViewport()
  }
})

test('About goes to its section and moves focus, from Home and from elsewhere', async ({ page }) => {
  const heading = page.getByRole('heading', { name: 'About', exact: true })
  for (const start of ['/', '/work']) {
    // The top bar's link on phones, and the sidebar's button on desktop.
    for (const [name, width] of [['About', 390], ['About Me', 1280]] as const) {
      await page.setViewportSize({ width, height: 500 })
      await page.goto(start)
      await page.getByRole('link', { name, exact: true }).click()
      await expect(page).toHaveURL(/\/#about$/)
      await expect(heading).toBeFocused()
      await expect(heading).toBeInViewport()
    }
  }
})

test('the intro and main actions show in exactly one place at every width', async ({ page }) => {
  await page.goto('/')
  const summary = page.getByText('I design solutions').filter({ visible: true })
  for (const width of [390, 768, 1023, 1024, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    await expect(summary, `summary at ${width}px`).toHaveCount(1)
    for (const name of ['Let’s talk', 'About Me']) {
      await expect(page.getByRole('link', { name, exact: true }), `${name} at ${width}px`).toHaveCount(1)
    }
  }
})
