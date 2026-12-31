export default function Badge({ children }) {
  return <span className={`badge badge-${String(children).toLowerCase().replace(/\s+/g, '-')}`}>{children}</span>
}
