import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import StatCard from '../components/StatCard.jsx'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import { STATUSES, TEAMS } from '../data/seed.js'
import { summarise } from '../utils/stats.js'

export default function Dashboard({ complaints, updateComplaint, resetData }) {
  const [status, setStatus] = useState('All')
  const [query, setQuery] = useState('')
  const s = summarise(complaints)
  const rows = complaints.filter((c) =>
    (status === 'All' || c.status === status) &&
    `${c.id} ${c.title} ${c.ward} ${c.category}`.toLowerCase().includes(query.toLowerCase()))

  const assign = (c, assignee) => {
    const changes = { assignee }
    if (assignee && c.status === 'Open') changes.status = 'Assigned'
    if (!assignee && c.status !== 'Resolved') changes.status = 'Open'
    updateComplaint(c.id, changes)
  }

  return (
    <>
      <PageHeader title="Community Dashboard">Assign each complaint to a team and move it from open to resolved.</PageHeader>
      <div className="container page-body">
        <div className="stat-grid">
          <StatCard value={s.total} label="Total complaints" />
          <StatCard value={s.open} label="Still open" />
          <StatCard value={s.high} label="High priority, unresolved" />
          <StatCard value={s.resolved} label="Resolved" />
        </div>
        <div className="panel">
          <div className="filters">
            <input type="search" aria-label="Search complaints" placeholder="Search by title, ward or ID" value={query} onChange={(e) => setQuery(e.target.value)} />
            <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>
              {['All', ...STATUSES].map((x) => <option key={x}>{x}</option>)}
            </select>
            <Button variant="outline" onClick={resetData}>Reset sample data</Button>
          </div>
          <div className="table-wrap">
            <table className="complaints">
              <thead><tr><th>Complaint</th><th>Ward</th><th>Priority</th><th>Assigned to</th><th>Status</th></tr></thead>
              <tbody>
                {rows.map((c) => (
                  <tr key={c.id}>
                    <td data-label="Complaint"><strong>{c.title}</strong><small>{c.id}, {c.category}{c.attachments?.length ? `, ${c.attachments.length} file(s)` : ''}</small></td>
                    <td data-label="Ward">{c.ward}</td>
                    <td data-label="Priority"><Badge>{c.priority}</Badge></td>
                    <td data-label="Assigned to">
                      <select aria-label={`Team for ${c.id}`} value={c.assignee} onChange={(e) => assign(c, e.target.value)}>
                        <option value="">Unassigned</option>
                        {TEAMS.map((t) => <option key={t}>{t}</option>)}
                      </select>
                    </td>
                    <td data-label="Status">
                      <select aria-label={`Status of ${c.id}`} value={c.status} onChange={(e) => updateComplaint(c.id, { status: e.target.value })}>
                        {STATUSES.map((x) => <option key={x}>{x}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {rows.length === 0 && <p className="hint">No complaints match. Clear the search or choose All.</p>}
        </div>
      </div>
    </>
  )
}
