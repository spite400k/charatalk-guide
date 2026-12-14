import { Outlet } from 'react-router-dom'
import { SiteFooter } from './SiteFooter'
import { SiteNav } from './SiteNav'

export function Layout() {
  return (
    <div className="app-shell">
      <SiteNav />
      <Outlet />
      <SiteFooter />
    </div>
  )
}
