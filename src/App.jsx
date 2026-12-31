import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Report from './pages/Report.jsx'
import Intelligence from './pages/Intelligence.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Analytics from './pages/Analytics.jsx'
import Impact from './pages/Impact.jsx'
import useHashRoute from './hooks/useHashRoute.js'
import useComplaints from './hooks/useComplaints.js'
import { MODULES } from './data/modules.js'

const PAGES = { home: Home, report: Report, ai: Intelligence, dashboard: Dashboard, analytics: Analytics, impact: Impact }

export default function App() {
  const { page, section, navigate } = useHashRoute()
  const store = useComplaints()
  const Page = PAGES[page] ?? Home

  useEffect(() => {
    const title = MODULES.find((m) => m.id === page)?.title
    document.title = page === 'home' || !title ? 'CIVICIQ' : `${title} | CIVICIQ`
    const target = section && document.getElementById(section)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo({ top: 0 })
  }, [page, section])

  return (
    <>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main').focus() }}>Skip to content</a>
      <Navbar page={page} navigate={navigate} />
      <main id="main" tabIndex={-1}>
        <Page {...store} navigate={navigate} />
      </main>
      <Footer navigate={navigate} />
    </>
  )
}
