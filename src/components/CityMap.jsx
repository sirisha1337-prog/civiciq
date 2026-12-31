import { useState } from 'react'

const PINS = [
  { x: 96, y: 92, status: 'Open', title: 'Overflowing bin', place: 'Ward 3, bus stand' },
  { x: 298, y: 74, status: 'Progress', title: 'Water pipe leak', place: 'Ward 3, market' },
  { x: 214, y: 196, status: 'Resolved', title: 'Pothole repaired', place: 'Ward 1, clinic road' },
  { x: 352, y: 262, status: 'Progress', title: 'Streetlight repair', place: 'Ward 5, Temple Street' },
  { x: 108, y: 284, status: 'Resolved', title: 'Drain cleared', place: 'Ward 4, main lane' },
]

export default function CityMap() {
  const [active, setActive] = useState(0)
  const pin = PINS[active]
  return (
    <div className="citymap">
      <svg viewBox="0 0 440 340" role="group" aria-label="Sample neighbourhood map with reported issues">
        <rect width="440" height="340" fill="#eef4f6" />
        <path d="M-10 250C90 220 130 270 230 240S380 150 450 165" stroke="#c9e3ee" strokeWidth="26" fill="none" />
        <g fill="#d6ece6"><rect x="24" y="22" width="112" height="44" rx="6" /><rect x="260" y="190" width="70" height="52" rx="6" /><rect x="330" y="20" width="90" height="36" rx="6" /></g>
        <g stroke="#fff" strokeWidth="12" fill="none">
          <path d="M0 132H440M0 312H440M62 0V340M176 0V340M254 0L272 340M388 0V340M176 58H440" />
        </g>
        {PINS.map((p, i) => (
          <g key={p.title} className={`pin pin-${p.status.toLowerCase()} ${i === active ? 'active' : ''}`} transform={`translate(${p.x} ${p.y})`}
            tabIndex={0} role="button" aria-label={`${p.title}, ${p.place}`} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
            <circle r="20" className="pin-halo" />
            <circle r="9" />
          </g>
        ))}
      </svg>
      <div className="map-card" aria-live="polite">
        <strong>{pin.title}</strong>
        <span>{pin.place}</span>
        <em className={`map-status pin-${pin.status.toLowerCase()}`}>{pin.status === 'Progress' ? 'In progress' : pin.status}</em>
      </div>
    </div>
  )
}
