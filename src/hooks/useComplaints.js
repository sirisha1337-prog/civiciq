import { useCallback, useEffect, useState } from 'react'
import { SEED } from '../data/seed.js'

const KEY = 'civiciq.complaints.v1'
const today = () => new Date().toLocaleDateString('en-CA')

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    if (Array.isArray(saved)) return saved
  } catch { /* storage unavailable or corrupt: fall back to sample data */ }
  return SEED
}

export default function useComplaints() {
  const [complaints, setComplaints] = useState(load)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(complaints)) } catch { /* ignore */ }
  }, [complaints])

  const addComplaint = useCallback((data) => {
    const id = `CIQ-${Date.now().toString().slice(-6)}`
    setComplaints((list) => [{ ...data, id, date: today(), status: 'Open', assignee: '', resolvedOn: '' }, ...list])
    return id
  }, [])

  const updateComplaint = useCallback((id, changes) => {
    setComplaints((list) => list.map((c) => {
      if (c.id !== id) return c
      const next = { ...c, ...changes }
      if (changes.status) next.resolvedOn = changes.status === 'Resolved' ? today() : ''
      return next
    }))
  }, [])

  const resetData = useCallback(() => setComplaints(SEED), [])

  return { complaints, addComplaint, updateComplaint, resetData }
}
