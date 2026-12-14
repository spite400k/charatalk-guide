import { Link } from 'react-router-dom'
import { brandName } from '../lib/copy'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>
        <strong>{brandName}</strong>
        {' — '}
        非公式ガイド
      </p>
      <p>
        <a href="/#about">免責・アフィリエイト開示</a>
        {' · '}
        <Link to="/diagnosis">雰囲気診断</Link>
      </p>
    </footer>
  )
}
