import assert from 'node:assert/strict'
import { chromium, expect } from '@playwright/test'

const origin = 'http://127.0.0.1:4173'
const routes = ['/', '/account-select', '/login', '/theme', '/offline-setup',
  '/not_auth', '/dashboard', '/settings', '/account-settings']

for (const path of routes) {
  const response = await fetch(origin + path)
  assert.equal(response.status, 200, path)
  assert.match(await response.text(), /name="robots" content="noindex"/, path)
}
for (const path of ['/missing-demo-route', '/assets/missing-demo.js', '/404.html']) {
  const response = await fetch(origin + path)
  assert.equal(response.status, 404, path)
  await response.body.cancel()
}
const robots = await fetch(origin + '/robots.txt')
assert.equal(robots.status, 200)
assert.equal(await robots.text(), 'User-agent: *\nAllow: /\n')

async function expectViewportWidth(page, width) {
  await expect.poll(() => page.evaluate(() => {
    const root = document.documentElement
    return [root.clientWidth, root.scrollWidth]
  })).toEqual([width, width])
}

const browser = await chromium.launch()
try {
  for (const [width, height] of [[375, 812], [768, 1024], [1440, 900]]) {
    const compact = width < 900
    const page = await browser.newPage({
      viewport: { width, height }, hasTouch: compact, isMobile: compact, locale: 'en-US',
    })
    page.setDefaultTimeout(10_000)
    try {
      assert.equal((await page.goto(origin)).status(), 200)
      await page.waitForURL(/\/dashboard\/?$/)
      await page.locator('.db-mail-list .db-mail-item').first().waitFor()
      await expectViewportWidth(page, width)

      if (compact) {
        await page.getByRole('textbox', { name: 'Search mail' }).waitFor()
        await page.getByRole('button', { name: 'Mailboxes', exact: true }).click()
        const inbox = page.locator('[data-pane="folders"]').getByRole('button', { name: 'Inbox', exact: true })
        await inbox.waitFor()
        await expectViewportWidth(page, width)
        await inbox.press('Enter')
        const list = page.locator('[data-pane="list"]')
        await list.locator('button.db-mail-subject').first().press('Enter')
        await page.locator('[data-pane="reader"] .db-mail-content').waitFor()
        await expectViewportWidth(page, width)
        await page.getByRole('button', { name: 'Mail list', exact: true }).click()
        await page.getByRole('button', { name: 'New Mail', exact: true }).click()
        await page.locator('[data-pane="reader"]').getByPlaceholder('Subject', { exact: true }).waitFor()
        await expectViewportWidth(page, width)
      }

      for (const [path, content] of [
        ['/dashboard', page.locator('.db-mail-list .db-mail-item').first()],
        ['/settings', page.getByRole('dialog', { name: 'Settings' })],
      ]) {
        assert.equal((await page.goto(origin + path)).status(), 200, path)
        await content.waitFor()
        assert.equal((await page.reload()).status(), 200, `${path} reload`)
        await content.waitFor()
        await expectViewportWidth(page, width)
      }
      console.log(`Demo smoke checks passed at ${width}px`)
    } finally {
      await page.close()
    }
  }
} finally {
  await browser.close()
}
