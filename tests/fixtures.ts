import { execFileSync, spawn } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { chromium, test as base, type Browser } from '@playwright/test'

const run = (command: string, ...args: string[]) =>
  execFileSync(command, args, { cwd: '/mnt/c', encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()

/** A new, empty profile, so tests never touch the real one. */
function createProfile(windows: boolean) {
  const parent = windows ? run('wslpath', run('cmd.exe', '/c', 'echo %TEMP%')) : tmpdir()
  const path = mkdtempSync(join(parent, 'vnssbelle-e2e-'))
  return { path, argument: windows ? run('wslpath', '-w', path) : path }
}

async function connect(port: number): Promise<Browser> {
  const url = `http://127.0.0.1:${port}`
  for (let attempt = 0; attempt < 60; attempt++) {
    const ready = await fetch(`${url}/json/version`).then(({ ok }) => ok, () => false)
    if (ready) return chromium.connectOverCDP(url)
    await sleep(250)
  }
  throw new Error(`Chrome did not start on port ${port}`)
}

/**
 * Set CHROME_PATH to test in an installed Chrome, for systems Playwright ships
 * no browser for. Windows Chrome works from WSL. Each worker starts its own,
 * because connections sharing one Chrome lose each other's dark mode setting.
 */
export const test = process.env.CHROME_PATH
  ? base.extend<object, object>({
      browser: [
        // Playwright insists on a destructured first argument, even an empty one.
        // eslint-disable-next-line no-empty-pattern
        async ({}, use, { parallelIndex }) => {
          const executable = process.env.CHROME_PATH!
          const port = 9340 + parallelIndex
          const inUse = await fetch(`http://127.0.0.1:${port}/json/version`).then(() => true, () => false)
          if (inUse) throw new Error(`Port ${port} already has a browser on it`)
          const profile = createProfile(executable.endsWith('.exe'))
          spawn(
            executable,
            [
              '--headless=new',
              `--remote-debugging-port=${port}`,
              `--user-data-dir=${profile.argument}`,
              '--no-first-run',
              '--no-default-browser-check',
              'about:blank',
            ],
            { stdio: 'ignore' },
          )
          const browser = await connect(port)
          await use(browser)
          const session = await browser.newBrowserCDPSession()
          await session.send('Browser.close').catch(() => {})
          // Windows holds on to the files for a moment after Chrome exits.
          for (let attempt = 0; attempt < 20 && existsSync(profile.path); attempt++) {
            await sleep(250)
            try {
              rmSync(profile.path, { recursive: true, force: true })
            } catch {
              // Try again.
            }
          }
        },
        { scope: 'worker', timeout: 60_000 },
      ],
    })
  : base

export { expect } from '@playwright/test'
