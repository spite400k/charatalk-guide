import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { WebAnalytics } from './WebAnalytics'

vi.mock('@vercel/analytics/react', () => ({
  Analytics: () => <div data-testid="vercel-analytics" />,
}))

describe('WebAnalytics', () => {
  it('skips Analytics outside production (default in tests)', () => {
    const { container } = render(<WebAnalytics />)
    expect(screen.queryByTestId('vercel-analytics')).not.toBeInTheDocument()
    expect(container.firstChild).toBeNull()
  })

  it('mounts Analytics when explicitly enabled', () => {
    render(<WebAnalytics enabled />)
    expect(screen.getByTestId('vercel-analytics')).toBeInTheDocument()
  })
})
