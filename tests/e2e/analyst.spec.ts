import { expect, test, type Page } from '@playwright/test'
const path = '/app/demo/ai-marketing-analyst'
async function checkWidth(page: Page) {
  expect(await page.locator('html').evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
}

test('opens evidence, filters bookmarks and manages a saved report', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1280, height: 850 })
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.addInitScript(() => localStorage.setItem('landing-language', 'en'))
  await page.goto('/app/demo/dashboard')
  await page.getByRole('complementary').getByRole('link', { name: 'AI Marketing Analyst' }).click()
  await expect(page.getByText('Demo Mode')).toBeVisible()
  await page.mouse.move(700, 150)
  await expect(page.getByRole('complementary').filter({ hasText: 'Ordexa' })).toHaveCSS(
    'width',
    '68px',
  )
  await expect(page.locator('.dashboard-layout')).toHaveCSS(
    'background-color',
    'rgb(255, 255, 255)',
  )
  await checkWidth(page)
  await expect(page.getByText('Sample report', { exact: false })).toBeVisible()
  await page.screenshot({ path: testInfo.outputPath('home.png') })
  const analyze = page.getByRole('button', { name: 'Analyze My Market' })
  await analyze.click()
  await expect(page.getByRole('alert')).toHaveText(['Choose a category', 'Enter a product name'])
  await page.getByText('Fashion', { exact: true }).click()
  await page.getByRole('button', { name: 'Oversized T-shirts' }).click()
  const preview = page.getByRole('button', { name: /Two looks, one tee/ })
  await preview.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByLabel('Product name')).toHaveValue('Oversized T-shirts')
  await page.getByText(/More options/).click()
  const urls = page.getByLabel('TikTok video URLs')
  await urls.fill('invalid')
  await page.getByText(/More options/).click()
  await analyze.click()
  await expect(urls).toBeVisible()
  await expect(urls).toHaveAttribute('aria-invalid', 'true')
  await urls.fill('')
  await page.getByLabel('Your observations').fill('Shop note')
  await analyze.click()
  await expect(page.getByRole('progressbar')).toBeVisible()
  await expect(page.getByText('What should I do next?')).toBeVisible()
  await expect(page.getByText('Partial results')).toBeVisible()
  await page.screenshot({ path: testInfo.outputPath('report.png') })
  const evidence = page.getByRole('button', { name: /Two looks, one tee/ }).first()
  await evidence.press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog.getByRole('button', { name: 'Watch original video' })).toBeDisabled()
  await page.screenshot({ path: testInfo.outputPath('drawer.png') })
  await dialog.getByText('Save video').click()
  await expect(dialog.getByText('Unsave video')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(evidence).toBeFocused()
  for (const section of ['Content', 'Customers', 'Competitors', 'Videos']) {
    await page.getByRole('button', { name: section, exact: true }).click()
    await checkWidth(page)
  }
  const filter = page.getByRole('button', { name: 'Saved Videos', exact: true })
  await filter.click()
  await expect(filter).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByText('View analysis', { exact: true })).toHaveCount(1)
  await page.getByLabel('Sort by').selectOption('views')
  await page.getByText('More filters').click()
  await page.getByLabel('Creator').selectOption({ index: 2 })
  await expect(page.getByText('No matching videos')).toBeVisible()
  await page.getByText('More filters').click()
  await page.getByText('Clear filters').click()
  await expect(page.getByLabel('Sort by')).toHaveValue('views')
  await expect(page.getByText('View analysis', { exact: true })).toHaveCount(8)
  await page.getByRole('button', { name: 'Save report' }).click()
  await expect(page).toHaveURL(/report=/)
  await page.reload()
  await expect(page.getByText('Report saved')).toBeVisible()
  await page.getByRole('link', { name: 'Analysis History' }).click()
  await page.getByRole('button', { name: 'Rename' }).click()
  await page.getByLabel('Report title').fill('December tees')
  await page.getByRole('button', { name: 'Rename' }).click()
  await expect(page.getByRole('link', { name: 'December tees' })).toBeVisible()
  await page.getByRole('button', { name: 'Delete' }).click()
  await dialog.getByRole('button', { name: 'Delete' }).click()
  await expect(page.getByText(/No saved reports yet/)).toBeVisible()
  await page.getByRole('link', { name: 'Saved Videos' }).click()
  await expect(page.getByRole('button', { name: 'Unsave video' })).toBeVisible()
})

test('Myanmar owner can use the form and inspect videos on a phone', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto(path)
  await expect(page.getByText('ဘာ Content တင်သင့်လဲ?')).toBeVisible()
  await page.screenshot({ path: testInfo.outputPath('home.png') })
  await page.getByRole('button', { name: 'လုပ်ငန်းမီနူး' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await page.getByText('အလှအပ', { exact: true }).click()
  await page.getByLabel('ပစ္စည်းအမည်').fill('နေရောင်ကာခရင်မ်')
  await checkWidth(page)
  await page.getByRole('button', { name: 'စျေးကွက် လေ့လာမယ်' }).click()
  await expect(page.getByText('အခု ဘာလုပ်သင့်လဲ?')).toBeVisible()
  await page.screenshot({ path: testInfo.outputPath('report.png') })
  await checkWidth(page)
  await expect(page.getByText('ဝယ်သူ', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'လေ့လာထားတဲ့ Video' }).click()
  await checkWidth(page)
  await page.getByText('လေ့လာချက် ကြည့်မယ်', { exact: true }).first().click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'သိမ်းမယ်', exact: true }).click()
  await expect(page.getByText('သိမ်းပြီးပါပြီ', { exact: true }).first()).toBeVisible()
})

test('sample opens without saving and respects compact tablet widths', async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 980 })
  await page.goto(path)
  await page.getByRole('link', { name: /နမူနာ လေ့လာချက်/ }).click()
  await expect(page.getByText('အခု ဘာလုပ်သင့်လဲ?')).toBeVisible()
  await checkWidth(page)
  await page.getByRole('button', { name: 'ပြိုင်ဘက်ဆိုင်များ', exact: true }).click()
  await checkWidth(page)
  await page.getByRole('link', { name: 'လေ့လာမှုမှတ်တမ်း', exact: true }).click()
  await expect(page.getByText(/လေ့လာချက် မသိမ်းရသေးပါ/)).toBeVisible()
})

for (const language of ['en', 'my']) {
  test(
    'new analysis has a focused category picker and a fresh start in ' + language,
    async ({ page }, testInfo) => {
      const english = language === 'en'
      await page.setViewportSize(
        english ? { width: 1366, height: 850 } : { width: 375, height: 812 },
      )
      await page.addInitScript((lang) => localStorage.setItem('landing-language', lang), language)
      await page.goto(path + '?view=new')
      const category = page.getByRole('button', {
        name: english ? 'Food' : 'စားသောက်ကုန်',
        exact: true,
      })
      await expect(category).toBeVisible()
      await expect(page.getByRole('textbox')).toHaveCount(0)
      await checkWidth(page)
      await page.screenshot({ path: testInfo.outputPath('choose.png') })
      await category.click()
      const input = page.getByLabel(english ? 'Product name' : 'ပစ္စည်းအမည်')
      await input.fill(english ? 'Tea leaf salad' : 'လက်ဖက်သုပ်')
      await page.getByRole('button', { name: english ? 'Change' : 'ပြောင်းမယ်', exact: true }).click()
      await category.click()
      await expect(input).toHaveValue(english ? 'Tea leaf salad' : 'လက်ဖက်သုပ်')
      await checkWidth(page)
      await page.screenshot({ path: testInfo.outputPath('product.png') })
      await page
        .getByRole('button', { name: english ? 'Analyze My Market' : 'စျေးကွက် လေ့လာမယ်' })
        .click()
      await expect(page).toHaveURL(/view=result/)
      await expect(
        page.getByRole('heading', { name: english ? 'What should I do next?' : 'အခု ဘာလုပ်သင့်လဲ?' }),
      ).toBeVisible()
      await checkWidth(page)
      await page.getByRole('link', { name: english ? 'New Analysis' : 'အသစ်လေ့လာမယ်' }).click()
      await expect(page).toHaveURL(/view=new/)
      await expect(category).toBeVisible()
      await category.click()
      await expect(input).toHaveValue('')
    },
  )
}

test('Myanmar fashion report shows just the chosen action and its sources', async ({
  page,
}, testInfo) => {
  await page.goto(path + '?view=sample')
  const size = page.getByRole('button', { name: 'ဆိုဒ်ရွေးနည်း ပြပါ' })
  const price = page.getByRole('button', { name: 'ကျသင့်ငွေကို ဖော်ပြပါ' })
  const stock = page.getByRole('button', { name: 'အသင့်ရှိတာနဲ့ ကြိုမှာရတာ ခွဲပြပါ' })
  const clips = page.getByRole('group', { name: /ကိုးကားထားတဲ့/ }).getByRole('button')
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 850 })
    await expect(size).toHaveAttribute('aria-pressed', 'true')
    await expect(clips).toHaveCount(2)
    await expect(clips.first()).toContainText('တီရှပ်တစ်ထည်')
    await checkWidth(page)
    await page.screenshot({ path: testInfo.outputPath('sample-' + width + '.png') })
    await price.click()
    await expect(clips.first()).toContainText('ဘယ်လောက်လဲ')
    await clips.first().press('Enter')
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.screenshot({ path: testInfo.outputPath('clip-' + width + '.png') })
    await page.keyboard.press('Escape')
    await expect(clips.first()).toBeFocused()
    await expect(price).toHaveAttribute('aria-pressed', 'true')
    await stock.click()
    await expect(clips.first()).toContainText('ကြိုမှာရလား')
    await size.click()
  }
})
