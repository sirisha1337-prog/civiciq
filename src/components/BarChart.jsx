export default function BarChart({ title, data, unit = 'reports' }) {
  const max = Math.max(1, ...data.map((d) => d.value))
  return (
    <figure className="panel chart">
      <figcaption>{title}</figcaption>
      <div className="bars">
        {data.map((d) => (
          <div className="bar-col" key={d.label} tabIndex={0} aria-label={`${d.label}: ${d.value} ${unit}`}>
            <div className="bar-track">
              <span className="bar-value">{d.value}</span>
              <div className="bar" style={{ height: `${(d.value / max) * 85}%` }} />
            </div>
            <span className="bar-label">{d.label}</span>
          </div>
        ))}
      </div>
    </figure>
  )
}
