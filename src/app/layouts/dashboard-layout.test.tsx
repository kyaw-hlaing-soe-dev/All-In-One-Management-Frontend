import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, beforeEach } from 'vitest'
import App from '@/app/app'
import { useUiStore } from '@/shared/stores/ui.store'

describe('DashboardLayout workspace navigation', () => {
  beforeEach(() => {
    window.localStorage.clear()
    useUiStore.setState({ sidebarCollapsed: false })
  })

  it('renders the demo dashboard in Myanmar by default and switches to English', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/app/demo/dashboard']}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'ခြုံငုံသုံးသပ်ချက်' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'English' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Dashboard' })).toBeInTheDocument()
  })

  it('navigates between demo workspace modules and toggles sidebar collapse', async () => {
    window.localStorage.setItem('landing-language', 'en')
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/app/demo/dashboard']}>
        <App />
      </MemoryRouter>,
    )

    await user.click(screen.getAllByRole('link', { name: 'Products' })[0])
    expect(screen.getByRole('heading', { level: 1, name: 'Products' })).toBeInTheDocument()

    const collapseBtn = screen.getAllByRole('button', { name: 'Workspace navigation' })[0]
    expect(collapseBtn).toHaveAttribute('aria-expanded', 'true')
    await user.click(collapseBtn)
    expect(collapseBtn).toHaveAttribute('aria-expanded', 'false')
  })

  it('renders unavailable page for unknown business or module', () => {
    window.localStorage.setItem('landing-language', 'en')
    render(
      <MemoryRouter initialEntries={['/app/demo/unknown-module']}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'Page unavailable' })).toBeInTheDocument()
  })
})
