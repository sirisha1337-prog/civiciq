import { useState } from 'react'
import Logo from './Logo.jsx'
import Button from './Button.jsx'
import { MODULES } from '../data/modules.js'

const SHORT = { home: 'Home', report: 'Report', ai: 'AI Intelligence', dashboard: 'Dashboard', analytics: 'Analytics', impact: 'Impact' }

export default function Navbar({ page, navigate }) {
  const [open, setOpen] = useState(false)
  const go = (id) => { setOpen(false); navigate(id) }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button className="logo-btn" onClick={() => go('home')} aria-label="CIVICIQ home"><Logo /></button>
        <button className="menu-btn" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav-links" className={open ? 'nav-links open' : 'nav-links'} aria-label="Main">
          {MODULES.map((m) => (
            <button key={m.id} className="nav-link" aria-current={page === m.id ? 'page' : undefined} onClick={() => go(m.id)}>
              {SHORT[m.id]}
            </button>
          ))}
          <Button className="nav-cta" onClick={() => go('report')}>Report an issue</Button>
        </nav>
      </div>
    </header>
  )
}
