import PageHeader from '../components/PageHeader.jsx'
import StatCard from '../components/StatCard.jsx'
import BarChart from '../components/BarChart.jsx'
import { WARDS } from '../data/seed.js'
import { byMonth, summarise } from '../utils/stats.js'

export default function Impact({ complaints }) {
  const s = summarise(complaints)
  const done = complaints.filter((c) => c.status === 'Resolved')

  return (
    <>
      <PageHeader title="Impact Dashboard">What has been fixed and how each ward is doing. Figures come from sample data.</PageHeader>
      <div className="container page-body">
        <div className="stat-grid">
          <StatCard value={s.resolved} label="Complaints resolved" />
          <StatCard value={`${s.rate}%`} label="Resolution rate" />
          <StatCard value={s.avgDays} label="Average days to resolve" />
          <StatCard value={s.high} label="High priority still waiting" />
        </div>
        <div className="two-col">
          <BarChart title="Complaints resolved per month" unit="resolved" data={byMonth(complaints, 'resolvedOn')} />
          <div className="panel">
            <h2>Resolution rate by ward</h2>
            {WARDS.map((w) => {
              const ward = summarise(complaints.filter((c) => c.ward === w))
              return (
                <div className="meter" key={w}>
                  <span>{w}</span>
                  <div><i style={{ width: `${ward.rate}%` }} /></div>
                  <b>{ward.rate}%</b>
                </div>
              )
            })}
          </div>
        </div>
        <div className="panel">
          <h2>Recently resolved</h2>
          <ul className="activity">
            {[...done].sort((a, b) => b.resolvedOn.localeCompare(a.resolvedOn)).slice(0, 6).map((c) => (
              <li key={c.id}><div><strong>{c.title}</strong><small>{c.ward}, {c.category}</small></div><span>Fixed {c.resolvedOn}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
