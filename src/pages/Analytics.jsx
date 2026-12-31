import PageHeader from '../components/PageHeader.jsx'
import BarChart from '../components/BarChart.jsx'
import { byCategory, byMonth, hotspots, recurring } from '../utils/stats.js'

export default function Analytics({ complaints }) {
  const spots = hotspots(complaints)
  const repeats = recurring(complaints).slice(0, 5)
  const months = byMonth(complaints)
  // Forecast: average of the last three months shown.
  const forecast = Math.round(months.slice(-3).reduce((s, m) => s + m.value, 0) / 3)

  return (
    <>
      <PageHeader title="Predictive Analytics">See which problems repeat and which wards need attention next.</PageHeader>
      <div className="container page-body">
        <div className="two-col">
          <BarChart title="Reports per month" data={months} />
          <BarChart title="Reports by issue type" data={byCategory(complaints)} />
        </div>
        <div className="panel">
          <h2>Potential hotspots</h2>
          <p className="hint">Darker wards have more reports, weighted towards unresolved and high priority ones. The highest ward scores 100.</p>
          <div className="heat-grid">
            {spots.map((w) => (
              <div key={w.ward} className={`heat heat-${w.risk >= 75 ? 4 : w.risk >= 50 ? 3 : w.risk >= 25 ? 2 : 1}`}>
                <h3>{w.ward}</h3>
                <strong>{w.risk}</strong>
                <span>{w.reports} reports, {w.open} open</span>
                <span>{w.reports ? `Mostly ${w.top.label.toLowerCase()}` : 'No reports'}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="two-col">
          <div className="panel">
            <h2>Recurring problems</h2>
            {repeats.length === 0 ? <p>No repeats yet.</p> : (
              <ul className="activity">
                {repeats.map((r) => <li key={r.ward + r.category}><div><strong>{r.category} in {r.ward}</strong></div><span>{r.count} reports</span></li>)}
              </ul>
            )}
          </div>
          <div className="panel">
            <h2>Next month estimate</h2>
            <p className="big">About {forecast} reports</p>
            <p>This is the average of the last three months. Replace it with a trained forecasting model once you have real history.</p>
          </div>
        </div>
      </div>
    </>
  )
}
