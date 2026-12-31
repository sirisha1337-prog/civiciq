import { CATEGORIES, WARDS } from '../data/seed.js'

const DAY = 86400000
const days = (a, b) => Math.round((new Date(b) - new Date(a)) / DAY)

export function summarise(list) {
  const resolved = list.filter((c) => c.status === 'Resolved')
  return {
    total: list.length,
    resolved: resolved.length,
    open: list.length - resolved.length,
    high: list.filter((c) => c.priority === 'High' && c.status !== 'Resolved').length,
    rate: list.length ? Math.round((resolved.length / list.length) * 100) : 0,
    avgDays: resolved.length ? (resolved.reduce((s, c) => s + days(c.date, c.resolvedOn), 0) / resolved.length).toFixed(1) : '0',
  }
}

export const byCategory = (list) => CATEGORIES
  .map((label) => ({ label, value: list.filter((c) => c.category === label).length }))
  .sort((a, b) => b.value - a.value)

export function byMonth(list, key = 'date', count = 6) {
  const latest = list.reduce((m, c) => (c.date > m ? c.date : m), '2026-01-01')
  const [y, m] = latest.split('-').map(Number)
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(y, m - 1 - (count - 1 - i), 1)
    const prefix = d.toLocaleDateString('en-CA').slice(0, 7)
    return { label: d.toLocaleString('en', { month: 'short' }), value: list.filter((c) => c[key]?.startsWith(prefix)).length }
  })
}

// Risk = share of reports in the ward, weighted up for unresolved and high priority ones.
export function hotspots(list) {
  const rows = WARDS.map((ward) => {
    const items = list.filter((c) => c.ward === ward)
    const weight = items.reduce((s, c) => s + 1 + (c.status !== 'Resolved' ? 2 : 0) + (c.priority === 'High' ? 1 : 0), 0)
    return { ward, reports: items.length, open: items.filter((c) => c.status !== 'Resolved').length, weight, top: byCategory(items)[0] }
  })
  const max = Math.max(1, ...rows.map((r) => r.weight))
  return rows.map((r) => ({ ...r, risk: Math.round((r.weight / max) * 100) }))
}

export function recurring(list) {
  const groups = {}
  list.forEach((c) => {
    const k = `${c.ward}|${c.category}`
    groups[k] = (groups[k] ?? 0) + 1
  })
  return Object.entries(groups)
    .filter(([, n]) => n >= 2)
    .sort((a, b) => b[1] - a[1])
    .map(([k, count]) => { const [ward, category] = k.split('|'); return { ward, category, count } })
}
