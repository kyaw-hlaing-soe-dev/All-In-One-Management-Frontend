import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { StockDemo } from '../components/stock-demo'
import { landingCopy } from '../data/landing-copy'

describe('StockDemo', () => {
  it('walks through counter sale, Telegram cart hold, confirmation, and replay', async () => {
    const user = userEvent.setup()
    render(<StockDemo text={landingCopy.en} />)

    expect(screen.getByText('8')).toBeInTheDocument()
    expect(screen.getByText('Opening balance')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Sell one at the counter/i }))
    expect(screen.getByText('7')).toBeInTheDocument()
    expect(screen.getByText('Counter sale')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Add two to Telegram cart/i }))
    expect(screen.getByText('7')).toBeInTheDocument()
    expect(screen.getByText('Added to Telegram cart')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Confirm Telegram order/i }))
    expect(screen.getByText('5')).toBeInTheDocument()
    expect(screen.getByText('Telegram order confirmed')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Replay demo/i }))
    expect(screen.getByText('8')).toBeInTheDocument()
  })

  it('renders Myanmar Unicode copy properly', () => {
    render(<StockDemo text={landingCopy.my} />)
    expect(screen.getByText(landingCopy.my.ledger)).toBeInTheDocument()
    expect(screen.getByText(landingCopy.my.item)).toBeInTheDocument()
  })
})
