import Icon from './Icon.jsx'

export default function ModuleCard({ icon, title, text, onClick }) {
  return (
    <button className="module-card" onClick={onClick}>
      <span className="module-icon"><Icon name={icon} /></span>
      <span className="module-title">{title}</span>
      <span className="module-text">{text}</span>
      <span className="module-open">Open {title}</span>
    </button>
  )
}
