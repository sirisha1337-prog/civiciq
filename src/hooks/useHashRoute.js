import { useCallback, useEffect, useState } from 'react'

// Tiny router: "#/report" or "#/home/about". No extra package needed.
const read = () => {
  const [page = 'home', section = ''] = window.location.hash.replace(/^#\/?/, '').split('/')
  return { page: page || 'home', section }
}

export default function useHashRoute() {
  const [route, setRoute] = useState(read)

  useEffect(() => {
    const onChange = () => setRoute(read())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const navigate = useCallback((page, section = '') => {
    const next = `#/${page}${section ? `/${section}` : ''}`
    if (window.location.hash === next) {
      const el = section && document.getElementById(section)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
    } else window.location.hash = next
  }, [])

  return { ...route, navigate }
}
