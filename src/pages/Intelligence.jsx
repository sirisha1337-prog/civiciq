import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import Button from '../components/Button.jsx'
import Badge from '../components/Badge.jsx'
import { LANGUAGES, PHRASES, detectIssue, prioritise, translate } from '../utils/civicAI.js'

export default function Intelligence({ complaints }) {
  const [text, setText] = useState(PHRASES[2].en)
  const [result, setResult] = useState(null)
  const [target, setTarget] = useState('ta')
  const [translation, setTranslation] = useState('')

  const analyse = () => setResult({ ...detectIssue(text), ...prioritise(text) })
  const runTranslate = () => setTranslation(translate(text, target) ?? 'This demo only translates the sample sentences. Connect a translation API for free text.')
  const change = (value) => { setText(value); setResult(null); setTranslation('') }

  const queue = complaints
    .filter((c) => c.status !== 'Resolved')
    .map((c) => ({ ...c, score: prioritise(`${c.title} ${c.description}`).score + { High: 100, Medium: 50, Low: 0 }[c.priority] }))
    .sort((a, b) => b.score - a.score)

  return (
    <>
      <PageHeader title="AI Civic Intelligence">Detect the issue, translate the complaint and decide what needs attention first. This demo uses simple keyword rules in place of a trained model.</PageHeader>
      <div className="container page-body">
        <div className="two-col">
          <div className="panel form">
            <label>Complaint text<textarea rows={5} value={text} onChange={(e) => change(e.target.value)} /></label>
            <div className="chips" aria-label="Sample sentences">
              {PHRASES.map((p) => <button key={p.en} className="chip" onClick={() => change(p.en)}>{p.en}</button>)}
            </div>
            <Button onClick={analyse} disabled={!text.trim()}>Analyse complaint</Button>
            <div className="inline">
              <label>Translate to
                <select value={target} onChange={(e) => { setTarget(e.target.value); setTranslation('') }}>
                  {Object.entries(LANGUAGES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </label>
              <Button variant="outline" onClick={runTranslate} disabled={!text.trim()}>Translate</Button>
            </div>
            {translation && <p className="notice" role="status" lang={target}>{translation}</p>}
          </div>
          <div className="panel" aria-live="polite">
            <h2>Analysis</h2>
            {!result ? <p className="hint">Choose Analyse complaint to see the issue type and priority.</p> : (
              <dl className="result">
                <dt>Issue type</dt><dd>{result.category}</dd>
                <dt>Matched words</dt><dd>{result.matches.join(', ') || 'None found'}</dd>
                <dt>Priority</dt><dd><Badge>{result.level}</Badge></dd>
                <dt>Urgency score</dt><dd>{result.score} out of 100<progress max="100" value={result.score} /></dd>
                <dt>Raised by</dt><dd>{result.reasons.join(', ') || 'No urgency words'}</dd>
              </dl>
            )}
          </div>
        </div>
        <div className="panel">
          <h2>Priority queue</h2>
          {queue.length === 0 ? <p>No open complaints.</p> : (
            <ol className="activity">
              {queue.map((c) => (
                <li key={c.id}><div><strong>{c.title}</strong><small>{c.ward}, {c.category}</small></div><Badge>{c.priority}</Badge></li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </>
  )
}
