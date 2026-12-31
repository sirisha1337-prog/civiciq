import { useEffect, useState } from 'react'

const MAX_MB = 50

export default function MediaUpload({ type, label, file, onChange }) {
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!file) return setUrl('')
    const next = URL.createObjectURL(file)
    setUrl(next)
    return () => URL.revokeObjectURL(next)
  }, [file])

  const pick = (f) => {
    if (!f) return
    if (!f.type.startsWith(`${type}/`)) return setError(`Choose a ${type} file.`)
    if (f.size > MAX_MB * 1024 * 1024) return setError(`Choose a file under ${MAX_MB} MB.`)
    setError('')
    onChange(f)
  }

  return (
    <div className="upload" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files[0]) }}>
      <label>
        <strong>{label}</strong>
        <span>Drop a file or click to choose</span>
        <input type="file" accept={`${type}/*`} onChange={(e) => { pick(e.target.files[0]); e.target.value = '' }} />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      {file && url && (
        <div className="preview">
          {type === 'image' && <img src={url} alt="Selected upload preview" />}
          {type === 'audio' && <audio src={url} controls />}
          {type === 'video' && <video src={url} controls />}
          <small>{file.name}</small>
          <button type="button" className="link" onClick={() => onChange(null)}>Remove {type}</button>
        </div>
      )}
    </div>
  )
}
