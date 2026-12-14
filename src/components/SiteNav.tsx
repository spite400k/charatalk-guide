import { Link } from 'react-router-dom'
import { brandName } from '../lib/copy'

export function SiteNav() {
  return (
    <header className="site-nav">
      <Link to="/" className="site-nav-brand">
        {brandName}
      </Link>
      <nav aria-label="ページ内">
        <a href="/#about-service">サービスについて</a>
        <a href="/#characters">キャラ一例</a>
        <a href="/#about">このサイトについて</a>
        <Link to="/diagnosis">診断</Link>
      </nav>
    </header>
  )
}
