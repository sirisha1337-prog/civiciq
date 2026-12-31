import Button from '../components/Button.jsx'
import CityMap from '../components/CityMap.jsx'
import ModuleCard from '../components/ModuleCard.jsx'
import StatCard from '../components/StatCard.jsx'
import Badge from '../components/Badge.jsx'
import { MODULES } from '../data/modules.js'
import { byCategory, summarise } from '../utils/stats.js'

const STEPS = [
  ['Report', 'A resident sends a photo, voice note or video with the ward.'],
  ['Understand', 'The platform suggests the issue type and how urgent it is.'],
  ['Act', 'A coordinator assigns a team and tracks progress.'],
  ['Learn', 'Repeat problems surface so teams can plan ahead.'],
]

export default function Home({ complaints, navigate }) {
  const s = summarise(complaints)
  const max = Math.max(1, ...byCategory(complaints).map((c) => c.value))
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>Build a Better Community Together.</h1>
            <p>Report what is broken, see who is fixing it, and help your neighbourhood spot problems before they grow.</p>
            <div className="actions">
              <Button onClick={() => navigate('report')}>Get Started</Button>
              <Button variant="outline" onClick={() => scrollTo('modules')}>Explore Platform</Button>
            </div>
          </div>
          <CityMap />
        </div>
      </section>

      <section className="section" aria-labelledby="overview">
        <div className="container">
          <h2 id="overview">What is happening now</h2>
          <div className="two-col">
            <div className="panel">
              <h3>Recent reports</h3>
              <ul className="activity">
                {complaints.slice(0, 5).map((c) => (
                  <li key={c.id}>
                    <div><strong>{c.title}</strong><small>{c.ward}, {c.date}</small></div>
                    <Badge>{c.status}</Badge>
                  </li>
                ))}
              </ul>
            </div>
            <div className="panel">
              <h3>Problems by type</h3>
              {byCategory(complaints).map((c) => (
                <div className="meter" key={c.label}>
                  <span>{c.label}</span>
                  <div><i style={{ width: `${(c.value / max) * 100}%` }} /></div>
                  <b>{c.value}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section tinted" id="modules">
        <div className="container">
          <h2>Six modules, one platform</h2>
          <div className="module-grid">
            {MODULES.map((m) => <ModuleCard key={m.id} {...m} onClick={() => (m.id === 'home' ? scrollTo('overview') : navigate(m.id))} />)}
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container two-col">
          <div>
            <h2>About CIVICIQ</h2>
            <p>CIVICIQ is a community intelligence platform that connects residents with the teams who maintain their streets, water and public spaces.</p>
            <p>Instead of complaints getting lost in calls and messages, each one has a type, a priority, an owner and a status that everyone can follow.</p>
          </div>
          <ol className="steps">
            {STEPS.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}
          </ol>
        </div>
      </section>

      <section className="section dark" id="impact-stats">
        <div className="container">
          <h2>Impact so far</h2>
          <p>Calculated live from the sample complaints in this demo.</p>
          <div className="stat-grid">
            <StatCard value={s.total} label="Issues reported" />
            <StatCard value={s.resolved} label="Issues resolved" />
            <StatCard value={`${s.rate}%`} label="Resolution rate" />
            <StatCard value={s.avgDays} label="Average days to resolve" />
          </div>
          <Button variant="light" onClick={() => navigate('impact')}>View impact dashboard</Button>
        </div>
      </section>
    </>
  )
}
