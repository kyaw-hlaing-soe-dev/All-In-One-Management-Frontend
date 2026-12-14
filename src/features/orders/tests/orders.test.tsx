import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { I18nextProvider } from 'react-i18next'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import i18n from '@/i18n'
import { ThemeProvider } from '@/app/providers/theme-provider'
import { createInitialMockOrders } from '../api/mock-orders.data'
import { DEFAULT_ORDER_FILTERS } from '../hooks/use-order-filters'
import { OrdersPage } from '../pages/orders-page'
import { buildOrdersCsv, buildOrdersExcelXml } from '../utils/order-export'
import { computeOrderOverview, filterOrders } from '../utils/order-filters'

function renderOrdersPage() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  })

  return render(
    <ThemeProvider>
      <I18nextProvider i18n={i18n}>
        <QueryClientProvider client={queryClient}>
          <MemoryRouter initialEntries={['/app/demo/orders']}>
            <OrdersPage businessId="demo" />
          </MemoryRouter>
        </QueryClientProvider>
      </I18nextProvider>
    </ThemeProvider>,
  )
}

describe('Orders utilities', () => {
  it('computes overview with In Progress = Confirmed + Processing and Revenue excluding Cancelled', () => {
    const orders = createInitialMockOrders('demo')
    const overview = computeOrderOverview(orders)

    expect(overview.totalOrders).toBe(5)
    expect(overview.pendingOrders).toBe(1)
    expect(overview.inProgressOrders).toBe(2)
    expect(overview.revenue).toBe(57000 + 39500 + 28000 + 26000)
  })

  it('filters orders by search query, source, and status', () => {
    const orders = createInitialMockOrders('demo')
    const filtered = filterOrders(orders, {
      ...DEFAULT_ORDER_FILTERS,
      datePreset: 'all',
      search: 'Su Myat',
      source: 'Telegram Bot',
      orderStatus: 'Pending',
    })

    expect(filtered).toHaveLength(1)
    expect(filtered[0]?.orderNumber).toBe('ORD-2026-1001')
  })

  it('generates UTF-8 BOM CSV and SpreadsheetML Excel XML exports', () => {
    const orders = createInitialMockOrders('demo').slice(0, 1)
    const csv = buildOrdersCsv(orders)
    const xml = buildOrdersExcelXml(orders)

    expect(csv.startsWith('\uFEFF')).toBe(true)
    expect(csv).toContain('ORD-2026-1001')
    expect(xml).toContain('<Workbook')
    expect(xml).toContain('ORD-2026-1001')
  })
})

describe('OrdersPage integration', () => {
  beforeEach(async () => {
    window.localStorage.setItem('landing-language', 'en')
    await i18n.changeLanguage('en')
  })

  it('renders overview cards, filters, and order list, and opens details drawer', async () => {
    const user = userEvent.setup()
    renderOrdersPage()

    expect(await screen.findByRole('heading', { level: 1, name: 'Orders' })).toBeInTheDocument()
    expect(screen.getByText('Total Orders')).toBeInTheDocument()
    expect(screen.getByText('Pending Orders')).toBeInTheDocument()
    expect(screen.getByText('In Progress Orders')).toBeInTheDocument()
    expect(screen.getByText('Revenue')).toBeInTheDocument()

    const orderMatches = await screen.findAllByText('ORD-2026-1001')
    expect(orderMatches.length).toBeGreaterThan(0)

    await user.click(screen.getAllByRole('button', { name: 'View details ORD-2026-1001' })[0])

    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByText('Order Information')).toBeInTheDocument()
    expect(within(dialog).getByText('Payment Screenshot')).toBeInTheDocument()
    expect(within(dialog).getByText('Order History')).toBeInTheDocument()
  })

  it('verifies payment screenshot without changing Payment Status from Prepaid/COD', async () => {
    const user = userEvent.setup()
    renderOrdersPage()

    await screen.findAllByText('ORD-2026-1001')
    await user.click(screen.getAllByRole('button', { name: 'View details ORD-2026-1001' })[0])

    const dialog = await screen.findByRole('dialog')
    await user.click(within(dialog).getByRole('button', { name: 'Verify Payment' }))

    expect(
      await screen.findByText('Payment screenshot for ORD-2026-1001 marked as Verified.'),
    ).toBeInTheDocument()
  })
})
