import { test, expect } from '@playwright/test'

const repoFixture = [{ id: 1, name: 'sample-project', owner: { login: 'Seyed005' }, language: 'JavaScript', stargazers_count: 3, forks_count: 1, updated_at: '2026-01-01T00:00:00Z', description: 'Public test fixture' }]
const eventFixture = [{ id: 'event-1', type: 'PushEvent', created_at: '2026-01-01T00:00:00Z', repo: { name: 'Seyed005/sample-project' } }]

async function preparePage(page) {
  const errors = []
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))
  page.on('console', (message) => { if (message.type() === 'error') errors.push(`console: ${message.text()}`) })
  page.on('requestfailed', (request) => errors.push(`requestfailed: ${request.url()} ${request.failure()?.errorText}`))
  await page.addInitScript(() => {
    window.__layoutShift = 0
    try { new PerformanceObserver((list) => { for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__layoutShift += entry.value }).observe({ type: 'layout-shift', buffered: true }) } catch { /* unsupported browser */ }
  })
  await page.route('https://api.github.com/**', async (route) => {
    const url = route.request().url()
    await route.fulfill({ status: 200, contentType: 'application/json', headers: { 'X-RateLimit-Remaining': '59' }, body: JSON.stringify(url.includes('/repos?') ? repoFixture : eventFixture) })
  })
  await page.route('https://fonts.googleapis.com/**', (route) => route.fulfill({ status: 200, contentType: 'text/css', body: '' }))
  await page.route('https://fonts.gstatic.com/**', (route) => route.fulfill({ status: 200, contentType: 'font/woff2', body: '' }))
  return errors
}

test('desktop loads, navigates, switches theme, and browser history remains usable', async ({ page }) => {
  const errors = await preparePage(page)
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect.poll(() => page.locator('.tactical-canvas canvas').count(), { timeout: 12_000 }).toBe(1)
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Projects', exact: true }).click()
  await expect(page).toHaveURL(/#projects$/)
  await expect(page.getByRole('heading', { name: 'Projects', exact: true })).toBeVisible()
  await page.goBack()
  await page.goForward()
  await expect(page).toHaveURL(/#projects$/)
  await expect(page.locator('html')).toHaveClass(/dark/)
  await page.getByRole('button', { name: 'Switch to light mode' }).click()
  await expect(page.locator('html')).not.toHaveClass(/dark/)
  await page.getByRole('button', { name: 'Switch to dark mode' }).click()
  await expect(page.locator('html')).toHaveClass(/dark/)
  await expect.poll(() => page.evaluate(() => window.__layoutShift)).toBeLessThan(0.25)
  expect(errors).toEqual([])
})

test('hero introduces Seyed Ismail Bilal and rotates professional-interest roles', async ({ page }) => {
  await preparePage(page)
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Seyed Ismail Bilal' })).toBeVisible()
  const role = page.locator('.tactical-role-text')
  await expect(role).toHaveText('Penetration Tester')
  await expect(role).toHaveText('Security Engineer', { timeout: 10_000 })
  await expect(page.getByRole('link', { name: 'Explore My Work' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Contact Me' })).toBeVisible()
})

test('mobile menu traps focus, closes on Escape, and restores focus', async ({ page }) => {
  await preparePage(page)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const launcher = page.getByRole('button', { name: 'Open menu' })
  await launcher.focus()
  await launcher.click()
  const dialog = page.getByRole('dialog', { name: 'Mobile navigation' })
  await expect(dialog).toBeVisible()
  await expect(page.locator('main')).toHaveAttribute('inert', '')
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(launcher).toBeFocused()
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden')
})

test('command palette keyboard navigation and certificate dialog close restore focus', async ({ page }) => {
  await preparePage(page)
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const paletteLauncher = page.getByRole('button', { name: /Open navigation palette/ })
  await paletteLauncher.focus()
  await page.keyboard.press('Control+k')
  const palette = page.getByRole('dialog', { name: 'Navigate the portfolio' })
  await expect(palette).toBeVisible()
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Escape')
  await expect(palette).toHaveCount(0)
  await expect(paletteLauncher).toBeFocused()
  await page.goto('/#certifications')
  const certifications = page.locator('#certifications')
  await expect(certifications.getByRole('heading', { name: 'Certifications', exact: true })).toBeVisible()
  const card = certifications.getByRole('button', { name: /Tap to view certificate/ }).first()
  await card.scrollIntoViewIfNeeded()
  await card.click()
  const preview = certifications.getByRole('button', { name: /Open full-size certificate for/ }).first()
  await expect(preview).toBeVisible()
  await preview.focus()
  await preview.click()
  const certDialog = page.getByRole('dialog', { name: /certificate$/i })
  await expect(certDialog).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(certDialog).toHaveCount(0)
  await expect(preview).toBeFocused()
})

test('contact validation and project navigation work without a main-site GitHub activity panel', async ({ page }) => {
  const errors = await preparePage(page)
  await page.setViewportSize({ width: 1024, height: 768 })
  await page.goto('/')
  await page.goto('/#contact')
  await page.getByLabel('Name').fill('Browser QA')
  const emailField = page.getByRole('textbox', { name: 'Email', exact: true })
  await emailField.fill('not-an-email')
  await page.getByRole('textbox', { name: 'Message' }).fill('Testing invalid input')
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect.poll(() => emailField.evaluate((el) => el.checkValidity())).toBe(false)
  await page.goto('/#projects')
  await expect(page.getByRole('heading', { name: 'Projects', exact: true })).toBeVisible()
  expect(errors).toEqual([])
})

test('BILAL.OS isolated harness opens and operates its local Security Lab app', async ({ page }) => {
  await preparePage(page)
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/e2e/bilalos.html')
  await page.getByRole('button', { name: 'Open application launcher' }).click()
  let launcher = page.getByRole('dialog', { name: 'Application launcher' })
  await expect(launcher).toBeVisible()
  await launcher.getByRole('button', { name: /SECURITY\.LAB/ }).click()
  const app = page.getByRole('dialog', { name: 'Security Lab', exact: true })
  await expect(app).toBeVisible()
  await app.getByLabel('Your assessment').fill('GET')
  await app.getByRole('button', { name: 'Check answer' }).click()
  await expect(app.getByText(/Correct/)).toBeVisible()
  await app.getByRole('button', { name: /Close SECURITY\.LAB/ }).click()
  await expect(app).toHaveCount(0)
  await page.getByRole('button', { name: 'Open application launcher' }).click()
  launcher = page.getByRole('dialog', { name: 'Application launcher' })
  await expect(launcher).toBeVisible()
  await launcher.getByRole('button', { name: /GITHUB\.APP/ }).click()
  const github = page.getByRole('dialog', { name: 'GitHub', exact: true })
  await expect(github).toBeVisible()
  await expect(github.getByRole('link', { name: 'sample-project', exact: true })).toBeVisible()
})

test('responsive layouts, theme contrast, and reduced-motion work across target viewports', async ({ page }) => {
  test.setTimeout(90_000)
  await preparePage(page)
  await page.addInitScript(() => localStorage.setItem('theme', 'dark'))
  for (const width of [320, 360, 375, 390, 430, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.locator('.ambient-particle-field')).toHaveCount(1)
    await expect(page.locator('.ambient-particle-field')).toHaveAttribute('aria-hidden', 'true')
    const portrait = page.locator('#top .tactical-portrait-frame img')
    await expect(page.locator('#top img[src="/profile.webp"]')).toHaveCount(1)
    await expect(page.locator('#about img[src="/profile.webp"]')).toHaveCount(0)
    await expect(page.locator('.spider-fallback-art, .architect-skill-graph, .skills-network, .skills-network-diagram')).toHaveCount(0)
    await expect(portrait).toBeVisible()
    await expect(portrait).toHaveCSS('border-radius', '50%')
    await expect(portrait).toHaveCSS('object-fit', 'cover')
    const dimensions = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth }))
    expect(dimensions.scrollWidth, `horizontal overflow at ${width}px in dark theme`).toBeLessThanOrEqual(dimensions.width + 1)
    const expectedColumns = width < 768 ? 1 : width < 1024 ? 2 : 3
    const cardColumns = await page.locator('.practice-grid').evaluate((node) => getComputedStyle(node).gridTemplateColumns.split(' ').length)
    expect(cardColumns, `hands-on card columns at ${width}px`).toBe(expectedColumns)
    await page.getByRole('button', { name: 'Switch to light mode' }).click()
    await expect(page.locator('html')).not.toHaveClass(/dark/)
    const lightDimensions = await page.evaluate(() => {
      const root = document.documentElement
      const viewportWidth = root.clientWidth
      const overflowers = [...document.body.querySelectorAll('*')]
        .map((el) => ({
          tag: el.tagName.toLowerCase(),
          id: el.id || null,
          className: typeof el.className === 'string' ? el.className : null,
          right: Math.round(el.getBoundingClientRect().right),
          width: Math.round(el.getBoundingClientRect().width),
        }))
        .filter((el) => el.right > viewportWidth + 1)
        .sort((a, b) => b.right - a.right)
        .slice(0, 10)
      return { width: viewportWidth, scrollWidth: root.scrollWidth, overflowers }
    })
    expect(lightDimensions.scrollWidth, `horizontal overflow at ${width}px in light theme; overflowing elements: ${JSON.stringify(lightDimensions.overflowers)}`).toBeLessThanOrEqual(lightDimensions.width + 1)
    await page.getByRole('button', { name: 'Switch to dark mode' }).click()
    await expect(page.locator('html')).toHaveClass(/dark/)
    if (width <= 900) await expect(page.locator('.tactical-canvas canvas')).toHaveCount(0)
  }
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('.tactical-canvas canvas')).toHaveCount(0)
  await expect(page.locator('.ambient-particle-field')).toHaveCount(1)
  await expect(page.locator('.tactical-scene-fallback')).toBeVisible()
})
