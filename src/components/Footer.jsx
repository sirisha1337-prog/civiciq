import Logo from './Logo.jsx'
import { MODULES } from '../data/modules.js'

export default function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p>AI-powered community intelligence that helps residents and local teams fix problems together.</p>
        </div>
        <div>
          <h3>Platform</h3>
          {MODULES.map((m) => <button key={m.id} onClick={() => navigate(m.id)}>{m.title}</button>)}
        </div>
        <div>
          <h3>Project</h3>
          <button onClick={() => navigate('home', 'about')}>About</button>
          <button onClick={() => navigate('home', 'modules')}>Modules</button>
          <button onClick={() => navigate('home', 'impact-stats')}>Impact</button>
        </div>
      </div>
      <p className="container footer-note">© {new Date().getFullYear()} CIVICIQ. Demo build using sample data.</p>
    </footer>
  )
}
