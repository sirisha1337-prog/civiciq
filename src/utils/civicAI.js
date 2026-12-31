// Rule-based stand-ins so the interface works without a backend.
// Swap these functions for calls to your ML / translation API.
const KEYWORDS = {
  Roads: ['road', 'pothole', 'crack', 'footpath', 'speed breaker', 'சாலை', 'सड़क'],
  Garbage: ['garbage', 'trash', 'waste', 'bin', 'dump', 'litter', 'குப்பை', 'कचरा'],
  Water: ['water', 'pipe', 'leak', 'tap', 'supply', 'தண்ணீர்', 'पानी'],
  Streetlights: ['light', 'lamp', 'dark', 'pole', 'விளக்கு', 'बत्ती'],
  Drainage: ['drain', 'sewage', 'sewer', 'flood', 'stagnant', 'வடிகால்', 'नाली'],
}
const URGENT = ['danger', 'accident', 'injur', 'school', 'hospital', 'clinic', 'flood', 'live wire', 'shock', 'burst', 'collapse', 'fire', 'overflow', 'days']

export function detectIssue(text = '') {
  const t = text.toLowerCase()
  const scored = Object.entries(KEYWORDS)
    .map(([category, words]) => ({ category, matches: words.filter((w) => t.includes(w)) }))
    .sort((a, b) => b.matches.length - a.matches.length)
  const best = scored[0]
  return best.matches.length ? best : { category: 'Other', matches: [] }
}

export function prioritise(text = '') {
  const reasons = URGENT.filter((w) => text.toLowerCase().includes(w))
  const { category } = detectIssue(text)
  let score = 30 + reasons.length * 22 + (['Water', 'Drainage'].includes(category) ? 15 : 0)
  score = Math.min(score, 98)
  return { score, level: score >= 70 ? 'High' : score >= 45 ? 'Medium' : 'Low', reasons }
}

export const LANGUAGES = { en: 'English', ta: 'Tamil', hi: 'Hindi' }

export const PHRASES = [
  { en: 'There is a large pothole on our road.', ta: 'எங்கள் சாலையில் ஒரு பெரிய பள்ளம் உள்ளது.', hi: 'हमारी सड़क पर एक बड़ा गड्ढा है।' },
  { en: 'Garbage has not been collected for three days.', ta: 'மூன்று நாட்களாக குப்பை எடுக்கப்படவில்லை.', hi: 'तीन दिनों से कचरा नहीं उठाया गया है।' },
  { en: 'A water pipe is leaking near the school.', ta: 'பள்ளிக்கு அருகில் தண்ணீர் குழாய் கசிகிறது.', hi: 'स्कूल के पास पानी का पाइप लीक हो रहा है।' },
  { en: 'The street light is not working.', ta: 'தெரு விளக்கு எரியவில்லை.', hi: 'सड़क की बत्ती काम नहीं कर रही है।' },
]

const norm = (s) => s.trim().replace(/[.।!]+$/, '').toLowerCase()

export function translate(text, to) {
  const hit = PHRASES.find((p) => Object.values(p).some((v) => norm(v) === norm(text)))
  return hit ? hit[to] : null
}
