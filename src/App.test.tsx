import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from './App'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('App routes', () => {
  it('renders LP sections on /', () => {
    renderAt('/')
    expect(
      screen.getByRole('heading', { level: 1, name: 'はじめてのキャラトーク手帖' }),
    ).toBeInTheDocument()
    expect(screen.getByText('はじめまして')).toBeInTheDocument()
    expect(screen.getByText('手帖をひらいてみよう')).toBeInTheDocument()
    const heroImg = document.querySelector('.hero-visual img')
    expect(heroImg).toBeTruthy()
    expect(heroImg).toHaveAttribute('alt', '')
    expect(
      screen.getByRole('heading', { name: 'DMM キャラトークとは' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'キャラ一例' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'このサイトについて' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Vercel Analytics による匿名のアクセス解析/),
    ).toBeInTheDocument()
    expect(screen.getAllByText('リンク準備中').length).toBeGreaterThan(0)
  })

  it('renders diagnosis stub', () => {
    renderAt('/diagnosis')
    expect(
      screen.getByRole('heading', { level: 1, name: '雰囲気診断' }),
    ).toBeInTheDocument()
    expect(screen.getByText('準備中')).toBeInTheDocument()
  })
})
