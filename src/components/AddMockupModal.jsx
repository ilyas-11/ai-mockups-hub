import { useEffect, useMemo, useState } from 'react'
import { Check, Clipboard, Code2, FilePlus2, X } from 'lucide-react'
import { statuses } from '../data/mockupsData'

const fresh = { title: '', category: '', summary: '', description: '', goal: '', status: 'In Progress', version: 'v0.1.0', supervisor: '', contributorsText: '', toolsText: '', diagram: '', image: '', imageName: '', modelNotes: '', datasetNotes: '', repo: '', demo: '', docs: '', modelCard: '' }
const IMAGE_LIMIT = 800 * 1024

function fromMockup(item) {
  if (!item) return fresh
  return { ...fresh, ...item, contributorsText: (item.contributors || []).join(', '), toolsText: (item.tools || []).join(', '), image: item.image || '', imageName: item.imageName || '', repo: item.links?.repo || '', demo: item.links?.demo || '', docs: item.links?.docs || '', modelCard: item.links?.modelCard || '' }
}

function makeRecord(form, initialItem) {
  return {
    id: initialItem?.id || form.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `mockup-${Date.now()}`,
    title: form.title.trim(), category: form.category.trim() || 'AI experiment', summary: form.summary.trim(),
    description: form.description.trim(), goal: form.goal.trim(), status: form.status, version: form.version.trim(),
    supervisor: form.supervisor.trim(), contributors: form.contributorsText.split(',').map((x) => x.trim()).filter(Boolean),
    tools: form.toolsText.split(',').map((x) => x.trim()).filter(Boolean), updated: new Date().toISOString().slice(0, 10),
    diagram: form.diagram.trim(), image: form.image.trim(), imageName: form.imageName,
    modelNotes: form.modelNotes.trim(), datasetNotes: form.datasetNotes.trim(),
    links: { repo: form.repo.trim(), demo: form.demo.trim(), docs: form.docs.trim(), modelCard: form.modelCard.trim() },
    accent: initialItem?.accent || 'blue', visual: initialItem?.visual || 'atlas',
  }
}

export default function AddMockupModal({ onClose, onAdd, onSave, initialItem = null }) {
  const [form, setForm] = useState(() => fromMockup(initialItem))
  const [attempted, setAttempted] = useState(false)
  const [copied, setCopied] = useState(false)
  const [imageError, setImageError] = useState('')
  const record = useMemo(() => makeRecord(form, initialItem), [form, initialItem])
  const snippetRecord = { ...record, image: record.image.startsWith('data:') ? `/screenshots/${record.imageName || 'project-preview.png'}` : record.image }
  const snippet = JSON.stringify(snippetRecord, null, 2)
  const errors = { title: !form.title.trim(), summary: !form.summary.trim(), supervisor: !form.supervisor.trim(), toolsText: !form.toolsText.trim() }

  useEffect(() => {
    const key = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [onClose])

  const change = (key, value) => setForm((old) => ({ ...old, [key]: value }))
  const submit = (event) => {
    event.preventDefault()
    setAttempted(true)
    if (Object.values(errors).some(Boolean)) return
    if (initialItem) onSave(record)
    else onAdd(record)
    onClose()
  }
  const selectImage = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { setImageError('Choose an image file.'); return }
    if (file.size > IMAGE_LIMIT) { setImageError('Choose an image smaller than 800 KB.'); return }
    const reader = new FileReader()
    reader.onload = () => { change('image', String(reader.result)); change('imageName', file.name); setImageError('') }
    reader.onerror = () => setImageError('The image could not be read. Please try another file.')
    reader.readAsDataURL(file)
    event.target.value = ''
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(snippet); setCopied(true); setTimeout(() => setCopied(false), 1800) }
    catch { document.getElementById('snippet-output')?.select() }
  }
  const field = (key, label, placeholder, options = {}) => <label className={`form-field ${options.wide ? 'field-wide' : ''}`}><span>{label}{options.required && <b> *</b>}</span>{options.multiline ? <textarea rows={options.rows || 3} value={form[key]} onChange={(event) => change(key, event.target.value)} placeholder={placeholder}/> : <input value={form[key]} onChange={(event) => change(key, event.target.value)} placeholder={placeholder}/ >}{attempted && errors[key] && <small className="field-error">{label} is required.</small>}</label>

  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="add-modal" role="dialog" aria-modal="true" aria-labelledby="add-title"><header className="modal-header"><div className="modal-breadcrumb"><span>WORKSPACE</span><span className="breadcrumb-slash">/</span><span>{initialItem ? 'EDIT MOCKUP' : 'NEW MOCKUP'}</span></div><button className="icon-button" onClick={onClose} aria-label="Close form"><X size={18}/></button></header><div className="add-modal-body"><div className="add-intro"><span className="add-icon"><FilePlus2 size={18}/></span><div><span className="eyebrow">{initialItem ? 'UPDATE THE COLLECTION' : 'ADD TO THE COLLECTION'}</span><h2 id="add-title">{initialItem ? 'Edit mockup details' : 'Document a new mockup'}</h2><p>Capture the essentials now. You can fill in the rest as the project evolves.</p></div></div><form id="mockup-form" onSubmit={submit} noValidate><div className="form-section"><h3>PROJECT DETAILS <span>01</span></h3><div className="form-grid">{field('title', 'Project title', 'e.g. Atlas — Research Copilot', { required: true })}{field('category', 'Category', 'e.g. Knowledge systems')}{field('summary', 'Short summary', 'What does this mockup do?', { required: true, wide: true, multiline: true, rows: 2 })}{field('description', 'Full description', 'Describe the experience and how it works.', { wide: true, multiline: true })}{field('goal', 'Problem / goal', 'What problem are you solving?', { wide: true, multiline: true, rows: 2 })}</div></div><div className="form-section"><h3>TEAM & STACK <span>02</span></h3><div className="form-grid"><label className="form-field"><span>Status <b>*</b></span><select value={form.status} onChange={(event) => change('status', event.target.value)}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></label>{field('version', 'Version', 'v0.1.0')}{field('supervisor', 'Supervisor', 'Full name', { required: true })}{field('contributorsText', 'Contributors', 'Separate names with commas')}{field('toolsText', 'Tools & technologies', 'React, Python, PyTorch', { required: true })}{field('diagram', 'Diagram path', '/diagrams/project-flow.svg')}</div></div><div className="form-section"><h3>PROJECT IMAGE <span>OPTIONAL</span></h3><div className="form-grid"><label className="form-field field-wide"><span>Image URL or public path</span><input value={form.image.startsWith('data:') ? '' : form.image} onChange={(event) => { change('image', event.target.value); change('imageName', '') }} placeholder={form.image.startsWith('data:') ? 'A local upload is selected below' : 'https://... or /screenshots/project.png'}/></label><label className="form-field field-wide"><span>Upload an image <small>(PNG, JPG, WebP · max 800 KB)</small></span><input type="file" accept="image/png,image/jpeg,image/webp" onChange={selectImage}/><small className="image-help">For team sharing, copy the image into public/screenshots/ and use that path above.</small>{imageError && <small className="field-error">{imageError}</small>}{form.image && <div className="image-preview-row"><img src={form.image} alt="Mockup preview"/><span>{form.imageName || 'Image preview'}</span><button type="button" className="reset-button" onClick={() => { change('image', ''); change('imageName', ''); setImageError('') }}>Remove image</button></div>}</label></div></div><div className="form-section"><h3>NOTES & LINKS <span>04</span></h3><div className="form-grid">{field('modelNotes', 'Model notes', 'Models, approach, limitations...', { multiline: true })}{field('datasetNotes', 'Dataset notes', 'Source, size, license...', { multiline: true })}{field('repo', 'Repository URL', 'https://github.com/your-team/project')}{field('demo', 'Demo URL', 'https://your-project.vercel.app')}{field('docs', 'Documentation URL', 'https://...')}{field('modelCard', 'Model card URL', 'https://huggingface.co/...')}</div></div><div className="snippet-panel"><div className="snippet-header"><div><Code2 size={15}/><span>DATA SNIPPET</span><small>Copy into src/data/mockupsData.js</small></div><button type="button" className="copy-button" onClick={copy}>{copied ? <Check size={13}/> : <Clipboard size={13}/>} {copied ? 'Copied' : 'Copy JSON'}</button></div><textarea id="snippet-output" className="snippet-code" readOnly value={snippet} aria-label="Generated mockup JSON snippet" /></div></form></div><footer className="add-modal-footer"><span className="required-note"><b>*</b> Required fields</span><div><button type="button" className="button button-quiet" onClick={onClose}>Cancel</button><button type="submit" form="mockup-form" className="button button-primary"><FilePlus2 size={15}/>{initialItem ? 'Save changes' : 'Add mockup'}</button></div></footer></section></div>
}
