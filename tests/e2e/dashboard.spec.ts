import { expect, test } from '@playwright/test'

for (const lang of ['my', 'en']) {
  test('responsive shop dashboard in ' + lang, async ({ page }, info) => {
    await page.addInitScript((language) => localStorage.setItem('landing-language', language), lang)
    await page.goto('/app/demo/dashboard')
    await expect(page.getByText(lang === 'my' ? 'နမူနာအချက်အလက်' : 'Demo data')).toBeVisible()
    await expect(page.getByText('1,250,000 MMK')).toBeVisible()
    await expect(page.locator('tbody tr')).toHaveCount(5)
    await page.locator('body').evaluate((body) => body.ownerDocument.fonts.ready)
    for (const width of [375, 768, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      await expect(page.locator('tbody tr').first()).toHaveCSS(
        'display',
        width < 600 ? 'grid' : 'table-row',
      )
      await page.screenshot({
        path: info.outputPath('dashboard-' + width + '.png'),
        fullPage: true,
      })
      expect(
        await page.locator('html').evaluate((root) => root.scrollWidth <= root.clientWidth),
      ).toBe(true)
    }
    const period = page.getByRole('combobox')
    await period.focus()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('option').first()).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await expect(page.getByRole('option').nth(1)).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.getByText('8,475,000 MMK')).toBeVisible()
    await expect(page).toHaveURL(/period=week/)
    await page.reload()
    await expect(page.getByText('8,475,000 MMK')).toBeVisible()
    await period.click()
    await page.getByRole('option', { name: lang === 'my' ? 'ယခုလ' : 'This month' }).click()
    await expect(page.getByText('16,920,000 MMK')).toBeVisible()
    await page.goBack()
    await expect(page.getByText('8,475,000 MMK')).toBeVisible()
    await expect(page.getByText('#1028')).toBeVisible()
  })
}

test('blocks other businesses and keeps demo data off placeholder pages', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('landing-language', 'en'))
  await page.goto('/app/another-business/dashboard')
  await expect(page.getByRole('heading', { name: 'Page unavailable' })).toBeVisible()
  await expect(page.getByText('Demo data')).toHaveCount(0)
  await page.goto('/app/demo/orders')
  await expect(page.getByRole('heading', { name: 'Orders', exact: true })).toBeVisible()
  await expect(page.getByText('Demo data')).toHaveCount(0)
})

test('recovers from an unavailable demo module without losing the period', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('landing-language', 'en'))
  const request = page.waitForRequest(/demo-dashboard\.ts/)
  await page.route(
    /demo-dashboard\.ts/,
    async (route) => {
      await expect(page.getByText('Loading dashboard…')).toBeVisible()
      await route.abort()
    },
    { times: 1 },
  )
  await page.goto('/app/demo/dashboard?period=week')
  await request
  await expect(page.getByRole('alert')).toContainText('Couldn’t load the dashboard')
  await page.getByRole('button', { name: 'Try again' }).click()
  await expect(page.getByText('8,475,000 MMK')).toBeVisible()
})

test('mobile menu returns focus and preserves the period', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 750 })
  await page.addInitScript(() => localStorage.setItem('landing-language', 'en'))
  await page.goto('/app/demo/dashboard?period=unknown&source=demo')
  await expect(page.getByText('1,250,000 MMK')).toBeVisible()
  await page.getByRole('combobox').click()
  await page.getByRole('option', { name: 'Last 7 days' }).click()
  const menu = page.getByRole('button', { name: 'Workspace navigation' })
  await menu.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(page.getByText('8,475,000 MMK')).toBeVisible()
  await page.getByRole('combobox').click()
  await page.getByRole('option', { name: 'Today' }).click()
  await expect(page).toHaveURL(/dashboard\?source=demo$/)
})
