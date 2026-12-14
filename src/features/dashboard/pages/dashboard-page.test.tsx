import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { I18nextProvider } from 'react-i18next'
import i18n from '@/i18n'
import { AttentionList } from '../components/attention-list'
import { LowStockList } from '../components/low-stock-list'
import { RecentOrders } from '../components/recent-orders'
import { MemoryRouter } from 'react-router'
import { DashboardPage } from './dashboard-page'
import * as fixture from './dashboard.fixture'
const { orders, stock } = fixture

describe('Dashboard lists', () => {
  it('renders supplied figures for the selected period and keeps current activity visible', () => {
    render(
      <MemoryRouter initialEntries={['/?period=week']}>
        <DashboardPage title="Dashboard" lang="en" menuButton={null} data={fixture} />
      </MemoryRouter>,
    )
    expect(screen.getByText('8,475,000 MMK')).toBeVisible()
    expect(screen.getByText('#1028')).toBeVisible()
    expect(screen.getByText('Linen Pants')).toBeVisible()
  })

  it('drops resolved tasks and empty inventory alerts and explains missing orders', async () => {
    const en = i18n.cloneInstance({ lng: 'en' })
    await en.changeLanguage('en')
    render(
      <I18nextProvider i18n={en}>
        <AttentionList tasks={[{ key: 'confirm', count: 0 }]} />
        <LowStockList items={[]} />
        <RecentOrders orders={[]} />
      </I18nextProvider>,
    )
    expect(screen.getByText("You're all caught up for today.")).toBeVisible()
    expect(screen.getByText('No orders yet.')).toBeVisible()
    expect(screen.queryByText('Low stock')).not.toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('limits inventory alerts and recent orders to five each', () => {
    render(
      <>
        <LowStockList
          items={[
            ...stock,
            ...['One', 'Two', 'Three'].map((product) => ({ product, remaining: 1 })),
          ]}
        />
        <RecentOrders orders={[...orders, { ...orders[0], id: '1000' }]} />
      </>,
    )
    expect(screen.getAllByRole('listitem')).toHaveLength(5)
    expect(screen.getAllByRole('row')).toHaveLength(6)
    expect(screen.queryByText('#1000')).not.toBeInTheDocument()
  })
})
