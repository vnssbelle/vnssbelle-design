import AxeBuilder from '@axe-core/playwright'
import { expect, test } from './fixtures.ts'

const routes = ['/', '/work/sample-study', '/system', '/journey', '/about']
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
      // axe can't judge text over an image, even a faint grain, and would skip it.
      await page.addStyleTag({ content: ':root:root:root { --grain: none }' })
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

test.describe('the journey without JavaScript', () => {
  test.use({ javaScriptEnabled: false })
  test('shows every chapter with its own picture', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/journey')
    await expect(page.locator('main ol > li [data-picture]:visible')).toHaveCount(4)
    await expect(page.locator('main [data-picture]:visible')).toHaveCount(4)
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
    await expect(page.getByRole('link', { name: 'Journey' })).toBeInViewport()
    await expect(page.getByRole('button', { name: 'Ask about me' })).toBeInViewport()
  }
})

test('the menu opens each page and marks where you are', async ({ page }) => {
  const nav = page.getByRole('navigation', { name: 'Main' })
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/work/sample-study')
    await expect(nav.locator('[aria-current]')).toHaveText('Work')
    for (const [name, path] of [['Journey', '/journey'], ['About', '/about'], ['Work', '/']]) {
      await nav.getByRole('link', { name }).click()
      await expect(page).toHaveURL(path)
      await expect(page.getByRole('heading', { level: 1, name })).toBeAttached()
      await expect(nav.locator('[aria-current]')).toHaveText(name)
    }
  }
})

test('the follower labels work tiles, and stays away when motion is unwelcome', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  const label = page.getByText('View project')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.getByRole('link', { name: 'Design system' }).hover()
  await expect(label).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.mouse.move(1000, 300)
  await expect(label).toBeVisible()
  await page.mouse.move(1000, 60)
  await expect(label).toHaveCount(0)
  // It never gets in the way of the tile itself.
  await page.mouse.click(1100, 300)
  await expect(page).toHaveURL('/system')
})

test('the journey picture follows the chapters in both directions', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/journey')
  const chapters = page.locator('main ol > li')
  const pinned = page.locator('main [data-picture]:visible')
  const pictures = ['code', 'browser', 'person', 'blocks']
  await expect(chapters).toHaveCount(4)
  await expect(pinned).toHaveCount(1)

  for (const index of [0, 1, 2, 3, 2, 1, 0]) {
    await chapters.nth(index).evaluate((item) => item.scrollIntoView({ block: 'center' }))
    await expect(pinned).toHaveAttribute('data-picture', pictures[index])
    await expect(page.locator('main li[data-active="true"]')).toHaveCount(1)
    await expect(chapters.nth(index)).toHaveAttribute('data-active', 'true')
    await expect(pinned).toBeInViewport({ ratio: 1 })
  }

  // Jumping straight to the end skips the chapters in between.
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await expect(pinned).toHaveAttribute('data-picture', 'blocks')

  const delays = () => pinned.locator('span').last().evaluate((cell) => getComputedStyle(cell).transitionDelay)
  expect(await delays()).toBe('0s')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  expect(await delays()).toBe('0.36s')
})

test('on a phone every chapter has its own picture', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/journey')
  await expect(page.locator('main [data-picture]:visible')).toHaveCount(4)
})
