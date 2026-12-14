import { expect, test, type Locator } from '@playwright/test'

// Check rendered foreground and nearest solid background, including inherited tokens.
async function contrast(locator: Locator, pseudo?: string) {
  return locator.evaluate((element, pseudo) => {
    const browser = element.ownerDocument.defaultView
    if (!browser) throw new Error('Expected an attached browser document')
    const luminance = (color: string) => {
      const linear = (color.match(/\d+/g) ?? []).slice(0, 3).map((value) => {
        const channel = Number(value) / 255
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
      })
      return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]
    }
    const text = luminance(browser.getComputedStyle(element, pseudo).color)
    let node = element
    while (
      node.parentElement &&
      browser.getComputedStyle(node).backgroundColor === 'rgba(0, 0, 0, 0)'
    ) {
      node = node.parentElement
    }
    const background = luminance(browser.getComputedStyle(node).backgroundColor)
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
      await expect(analyst).toHaveCSS('font-weight', '650')
      await expect(page.getByRole('heading', { level: 1 })).toHaveCSS('font-weight', '700')
      expect(await contrast(analyst)).toBeGreaterThanOrEqual(7)
      await sidebar.screenshot({ path: testInfo.outputPath('sidebar.png') })
      await analyst.click()
      await page.mouse.move(600, 100)
      const product = page.getByRole('textbox').first()
      await expect(product).toBeVisible()
      await expect(page.locator('main h1')).toHaveCSS('font-weight', '700')
      await expect(page.locator('form button[type="submit"]')).toHaveCSS('font-weight', '700')
      await expect(product).toHaveCSS('font-weight', '550')
      expect(await contrast(product, '::placeholder')).toBeGreaterThanOrEqual(7)
      expect(await contrast(page.locator('main [aria-current="page"]'))).toBeGreaterThanOrEqual(4.5)
      expect(await contrast(page.locator('form button[type="submit"]'))).toBeGreaterThanOrEqual(4.5)
    },
  )
}

for (const lang of ['en', 'my']) {
  test(
    'loads local type across public and workspace routes in ' + lang,
    async ({ page }, testInfo) => {
      await page.addInitScript(
        (language) => localStorage.setItem('landing-language', language),
        lang,
      )
      const routes = [
        '/',
        '/login',
        '/register',
        '/missing-page',
        '/app/demo/dashboard',
        '/app/demo/ai-marketing-analyst?view=new',
      ]
      for (const width of [375, 1280]) {
        await page.setViewportSize({ width, height: 850 })
        for (const [index, path] of routes.entries()) {
          await page.goto(path)
          const heading = page.getByRole('heading').first()
          await expect(heading).toBeVisible()
          await expect(page.locator('body')).toHaveCSS('font-weight', '550')
          const fonts = await page.locator('body').evaluate(async (body) => {
            const fonts = body.ownerDocument.fonts
            await fonts.ready
            return Array.from(fonts, (font: { status: string; family: string }) =>
              font.status === 'loaded' ? font.family : '',
            )
          })
          expect(fonts).toContain(lang === 'my' ? 'Noto Sans Myanmar' : 'Roboto')
          expect(
            await page.locator('html').evaluate((el) => el.scrollWidth <= el.clientWidth),
            path,
          ).toBe(true)
          if (width === 375)
            await page.screenshot({ path: testInfo.outputPath('page-' + index + '.png') })
        }
      }
    },
  )
}
