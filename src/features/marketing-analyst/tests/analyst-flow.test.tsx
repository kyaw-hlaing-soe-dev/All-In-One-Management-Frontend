import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router'
import { afterEach, it, expect, vi } from 'vitest'
import i18n from '@/i18n'
import { MarketingAnalystPage } from '../pages/marketing-analyst-page'
import { analystApi } from '../api/marketing-analyst.api'
import { sampleReport } from '../mocks/analysis.mock'
import { TooltipProvider } from '@/shared/components/ui/tooltip'

afterEach(() => vi.restoreAllMocks())

it('uses shop defaults, keeps input on failure and recovers from empty results', async () => {
  const user = userEvent.setup()
  await i18n.changeLanguage('en')
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  const start = vi.spyOn(analystApi, 'start').mockRejectedValueOnce(new Error('timeout'))
  const sample = sampleReport('demo')
  const empty = {
    ...sample,
    videos: [],
    customers: [],
    recommendations: [],
    trends: [],
    competitors: [],
  }
  start.mockResolvedValueOnce({ id: 'empty', businessId: 'demo', status: 'PENDING', step: 0 })
  vi.spyOn(analystApi, 'poll').mockResolvedValueOnce({
    id: 'empty',
    businessId: 'demo',
    status: 'COMPLETED',
    step: 4,
    report: empty,
  })
  render(
    <MemoryRouter>
      <QueryClientProvider client={new QueryClient()}>
        <TooltipProvider>
          <MarketingAnalystPage businessId="demo" shop={{ category: 'food', products: ['လက်ဖက်'] }} />
        </TooltipProvider>
      </QueryClientProvider>
    </MemoryRouter>,
  )
  expect(await screen.findByRole('combobox', { name: 'Product category' })).toHaveValue('food')
  expect(screen.getByLabelText('Product name')).toHaveValue('လက်ဖက်')
  await user.click(screen.getByRole('button', { name: 'Analyze My Market' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Analysis could not finish')
  await user.click(screen.getByRole('button', { name: 'Try again' }))
  expect(await screen.findByText('No matching videos')).toBeVisible()
  expect(start.mock.calls[1]).toEqual(start.mock.calls[0])
  await user.click(screen.getByRole('link', { name: 'New Analysis' }))
  expect(await screen.findByLabelText('Product name')).toHaveValue('လက်ဖက်')
})

it('reveals lower priorities on demand and distinguishes ideas without evidence', async () => {
  await i18n.changeLanguage('en')
  const user = userEvent.setup()
  const report = sampleReport('demo')
  report.recommendations.push({
    ...report.recommendations[0],
    priority: 4,
    basis: 'hypothesis',
    action: { en: 'Fourth action', my: 'စမ်းကြည့်ပါ' },
    evidence: [],
  })
  vi.spyOn(analystApi, 'library').mockResolvedValue({ reports: [report], saved: [] })
  render(
    <MemoryRouter initialEntries={['/?report=' + report.id]}>
      <QueryClientProvider client={new QueryClient()}>
        <TooltipProvider>
          <MarketingAnalystPage businessId="demo" />
        </TooltipProvider>
      </QueryClientProvider>
    </MemoryRouter>,
  )
  const more = await screen.findByRole('button', { name: 'More recommendations' })
  expect(screen.queryByText('Fourth action')).toBeNull()
  await user.click(more)
  const fourth = screen.getByRole('article', { name: 'Fourth action' })
  expect(within(fourth).getByText('Idea to test')).toBeVisible()
  expect(within(fourth).queryByRole('group', { name: 'Supporting videos' })).toBeNull()
  expect(screen.getAllByRole('group', { name: 'Supporting videos' })).toHaveLength(3)
  await user.click(more)
  expect(screen.queryByText('Fourth action')).toBeNull()
  for (const item of report.recommendations.slice(0, 3)) {
    const article = screen.getByRole('article', { name: item.action.en })
    expect(within(article).getByText(item.idea.en)).toBeVisible()
    expect(within(article).getByText(item.why.en)).toBeVisible()
  }
})
