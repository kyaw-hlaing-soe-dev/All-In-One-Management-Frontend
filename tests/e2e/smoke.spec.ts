import { expect, test } from '@playwright/test'

test.describe('Landing and demo workspace smoke test', () => {
  test('toggles language, runs stock demo, and navigates to demo dashboard', async ({ page }) => {
    await page.goto('/')

    await expect(page.locator('#demo-title')).toBeVisible()
    await page.getByRole('button', { name: /English/ }).click()
    await expect(
      page.getByRole('heading', { name: /Sell in store and on Telegram/i }),
    ).toBeVisible()

    await page.getByRole('link', { name: /Preview dashboard/i }).click()
    await expect(page).toHaveURL(/\/businesses\/demo\/dashboard$/)
    await expect(page.getByRole('heading', { level: 1, name: 'Dashboard' })).toBeVisible()
  })
})
