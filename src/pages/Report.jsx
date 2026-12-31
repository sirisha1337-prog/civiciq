import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import MediaUpload from '../components/MediaUpload.jsx'
import Button from '../components/Button.jsx'
import Badge from '../components/Badge.jsx'
import { CATEGORIES, WARDS } from '../data/seed.js'
import { detectIssue, prioritise } from '../utils/civicAI.js'

const EMPTY = { title: '', description: '', ward: '', category: '' }
const NO_MEDIA = { image: null, audio: null, video: null }

export default function Report({ addComplaint, navigate }) {
  const [form, setForm] = useState(EMPTY)
  const [media, setMedia] = useState(NO_MEDIA)
  const [sent, setSent] = useState('')

  const text = `${form.title} ${form.description}`
  const suggestion = detectIssue(text)
  const priority = prioritise(text)
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const attachments = Object.values(media).filter(Boolean).map((f) => f.name)
    const id = addComplaint({ ...form, title: form.title.trim(), category: form.category || suggestion.category, priority: priority.level, attachments })
    setSent(id)
    setForm(EMPTY)
    setMedia(NO_MEDIA)
  }

  return (
    <>
      <PageHeader title="Report an Issue">Tell us what is wrong and where. Add a photo, voice note or video if you have one.</PageHeader>
      <div className="container page-body">
        {sent && (
          <div className="notice" role="status">
            <span>Report {sent} submitted.</span>
            <Button variant="outline" onClick={() => navigate('dashboard')}>Track it on the dashboard</Button>
          </div>
        )}
        <form className="two-col" onSubmit={submit}>
          <div className="panel form">
            <label>Short title<input required pattern=".*\S.*" maxLength={90} value={form.title} onChange={set('title')} placeholder="Pothole near the school gate" /></label>
            <label>What happened?<textarea rows={5} value={form.description} onChange={set('description')} placeholder="Describe the problem, how long it has been there and any danger." /></label>
            <label>Ward
              <select required value={form.ward} onChange={set('ward')}>
                <option value="">Select a ward</option>
                {WARDS.map((w) => <option key={w}>{w}</option>)}
              </select>
            </label>
            <label>Issue type
              <select value={form.category} onChange={set('category')}>
                <option value="">Suggest for me ({suggestion.category})</option>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <p>Suggested priority: <Badge>{priority.level}</Badge></p>
          </div>
          <div className="panel form">
            {[['image', 'Photo'], ['audio', 'Voice note'], ['video', 'Video']].map(([type, label]) => (
              <MediaUpload key={type} type={type} label={label} file={media[type]} onChange={(f) => setMedia((m) => ({ ...m, [type]: f }))} />
            ))}
            <p className="hint">In this demo, files are previewed in your browser only. Connect storage to keep them.</p>
            <Button type="submit">Submit report</Button>
          </div>
        </form>
      </div>
    </>
  )
}
