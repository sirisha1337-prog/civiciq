import { useCallback, useEffect, useState } from 'react'
import { SEED } from '../data/seed.js'

const KEY = 'civiciq.complaints.v1'
const API = 'http://localhost:5000/api/complaints'
const today = () => new Date().toLocaleDateString('en-CA')

const send = (method, url, body) =>
  fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }).catch(() => console.warn('Backend not reachable'))

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    if (Array.isArray(saved)) return saved
  } catch { /* use sample data */ }
  return SEED
}

export default function useComplaints() {
  const [complaints, setComplaints] = useState(load)

  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then((list) => (list ? setComplaints(list) : send('PUT', API, load())))
      .catch(() => console.warn('Backend not reachable'))
  }, [])

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(complaints)) } catch { /* ignore */ }
  }, [complaints])

  const addComplaint = useCallback((data) => {
    const id = `CIQ-${Date.now().toString().slice(-6)}`
    const item = { ...data, id, date: today(), status: 'Open', assignee: '', resolvedOn: '' }
    setComplaints((list) => [item, ...list])
    send('POST', API, item)
    return id
  }, [])

  const updateComplaint = useCallback((id, changes) => {
    const patch = { ...changes }
    if (changes.status) patch.resolvedOn = changes.status === 'Resolved' ? today() : ''
    setComplaints((list) => list.map((c) => (c.id === id ? { ...c, ...patch } : c)))
    send('PATCH', `${API}/${id}`, patch)
  }, [])

  const resetData = useCallback(() => {
    setComplaints(SEED)
    send('PUT', API, SEED)
  }, [])

  return { complaints, addComplaint, updateComplaint, resetData }
}