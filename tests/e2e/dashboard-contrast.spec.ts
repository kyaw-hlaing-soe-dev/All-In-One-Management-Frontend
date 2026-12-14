import { expect, test, type Locator } from '@playwright/test'

// Check rendered foreground and nearest solid background, including inherited tokens.
async function contrast(locator: Locator, pseudo?: string) {
  return locator.evaluate((element, pseudo) => {
    const luminance = (color: string) => {
      const linear = (color.match(/\d+/g) ?? []).slice(0, 3).map((value) => {
        const channel = Number(value) / 255
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
      })
      return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]
    }
    const text = luminance(getComputedStyle(element, pseudo).color)
    let node = element
    while (node.parentElement && getComputedStyle(node).backgroundColor === 'rgba(0, 0, 0, 0)') {
      node = node.parentElement
    }
    const background = luminance(getComputedStyle(node).backgroundColor)
    return (Math.max(text, background) + 0.05) / (Math.min(text, background) + 0.05)
  }, pseudo)
}

for (const lang of ['en', 'my']) {
  test(
    'dashboard and Analyst labels have strong contrast in ' + lang,
    async ({ page }, testInfo) => {
      await page.addInitScript(
        (language) => localStorage.setItem('landing-language', language),
        lang,
      )
      await page.goto('/app/demo/dashboard')
      const sidebar = page.getByRole('complementary')
      await sidebar.hover()
      const section = sidebar.locator('h2').first()
      await expect(section).toHaveCSS('opacity', '1')
      await expect(sidebar).toHaveCSS('width', '272px')
      await expect(page.locator('html')).toHaveAttribute('lang', lang)
      expect(await contrast(section)).toBeGreaterThanOrEqual(7)
      expect(await contrast(sidebar.locator('[aria-current="page"]'))).toBeGreaterThanOrEqual(7)
      const analyst = sidebar.locator('a[href$="/ai-marketing-analyst"]')
      await expect(analyst).toHaveCSS('font-weight', '600')
      await expect(page.getByRole('heading', { level: 1 })).toHaveCSS('font-weight', '700')
      expect(await contrast(analyst)).toBeGreaterThanOrEqual(7)
      await sidebar.screenshot({ path: testInfo.outputPath('sidebar.png') })
      await analyst.click()
      await page.mouse.move(600, 100)
      const product = page.getByRole('textbox').first()
      await expect(product).toBeVisible()
      await expect(page.locator('main h1')).toHaveCSS('font-weight', '700')
      await expect(page.locator('form button[type="submit"]')).toHaveCSS('font-weight', '700')
      await expect(product).toHaveCSS('font-weight', '500')
      expect(await contrast(product, '::placeholder')).toBeGreaterThanOrEqual(7)
      expect(await contrast(page.locator('main [aria-current="page"]'))).toBeGreaterThanOrEqual(4.5)
      expect(await contrast(page.locator('form button[type="submit"]'))).toBeGreaterThanOrEqual(4.5)
    },
  )
}
