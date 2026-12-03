import { useEffect, useMemo, useState } from 'react'
import { FilePlus2, X } from 'lucide-react'
import { statuses } from '../data/mockupsData'
import { uploadProjectImage } from '../lib/supabase'

const fresh = { title: '', category: '', summary: '', description: '', goal: '', status: 'In Progress', version: 'v0.1.0', supervisor: '', contributorsText: '', toolsText: '', diagram: '', image: '', imageName: '', modelNotes: '', datasetNotes: '', repo: '', demo: '', docs: '', modelCard: '' }
const IMAGE_LIMIT = 10 * 1024 * 1024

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
  const [imageError, setImageError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [saving, setSaving] = useState(false)
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(initialItem?.image || '')
  const record = useMemo(() => makeRecord(form, initialItem), [form, initialItem])
  const errors = { title: !form.title.trim(), summary: !form.summary.trim(), supervisor: !form.supervisor.trim(), toolsText: !form.toolsText.trim() }

  useEffect(() => {
    const key = (event) => event.key === 'Escape' && !saving && onClose()
    window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [onClose, saving])

  useEffect(() => () => { if (imagePreview.startsWith('blob:')) URL.revokeObjectURL(imagePreview) }, [imagePreview])

  const change = (key, value) => setForm((old) => ({ ...old, [key]: value }))
  const submit = async (event) => {
    event.preventDefault()
    setAttempted(true)
    if (Object.values(errors).some(Boolean)) return
    setSaving(true)
    setSubmitError('')
    try {
      const project = imageFile ? { ...record, ...await uploadProjectImage(imageFile, record.id) } : record
      if (initialItem) await onSave(project)
      else await onAdd(project)
      onClose()
    } catch (error) {
      if (String(error.message || '').toLowerCase().includes('bucket not found')) {
        setSubmitError('Image storage is not set up yet. Run supabase/schema.sql in the Supabase SQL Editor to create the project-images bucket, then try again.')
      } else {
        setSubmitError(error.message || 'Could not save this project. Please try again.')
      }
    } finally {
      setSaving(false)
    }
  }

  const selectImage = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) { setImageError('Choose a PNG, JPG, or WebP image.'); return }
    if (file.size > IMAGE_LIMIT) { setImageError('Choose an image smaller than 10 MB.'); return }
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
    change('imageName', file.name)
    setImageError('')
    event.target.value = ''
  }

  const removeImage = () => { setImageFile(null); setImagePreview(''); change('image', ''); change('imageName', ''); setImageError('') }
  const field = (key, label, placeholder, options = {}) => <label className={`form-field ${options.wide ? 'field-wide' : ''}`}><span>{label}{options.required && <b> *</b>}</span>{options.multiline ? <textarea rows={options.rows || 3} value={form[key]} onChange={(event) => change(key, event.target.value)} placeholder={placeholder}/> : <input value={form[key]} onChange={(event) => change(key, event.target.value)} placeholder={placeholder}/ >}{attempted && errors[key] && <small className="field-error">{label} is required.</small>}</label>

  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && !saving && onClose()}>
    <section className="add-modal" role="dialog" aria-modal="true" aria-labelledby="add-title">
      <header className="modal-header">
        <div className="modal-breadcrumb"><span>WORKSPACE</span><span className="breadcrumb-slash">/</span><span>{initialItem ? 'EDIT MOCKUP' : 'NEW MOCKUP'}</span></div>
        <button className="icon-button" onClick={onClose} aria-label="Close form" disabled={saving}><X size={18}/></button>
      </header>
      <div className="add-modal-body">
        <div className="add-intro"><span className="add-icon"><FilePlus2 size={18}/></span><div><span className="eyebrow">{initialItem ? 'UPDATE THE COLLECTION' : 'ADD TO THE COLLECTION'}</span><h2 id="add-title">{initialItem ? 'Edit mockup details' : 'Document a new mockup'}</h2><p>Capture the essentials now. You can fill in the rest as the project evolves.</p></div></div>
        {submitError && <div className="form-error-banner" role="alert">{submitError}</div>}
        <form id="mockup-form" onSubmit={submit} noValidate>
          <div className="form-section"><h3>PROJECT DETAILS <span>01</span></h3><div className="form-grid">
            {field('title', 'Project title', 'e.g. Atlas — Research Copilot', { required: true })}
            {field('category', 'Category', 'e.g. Knowledge systems')}
            {field('summary', 'Short summary', 'What does this mockup do?', { required: true, wide: true, multiline: true, rows: 2 })}
            {field('description', 'Full description', 'Describe the experience and how it works.', { wide: true, multiline: true })}
            {field('goal', 'Problem / goal', 'What problem are you solving?', { wide: true, multiline: true, rows: 2 })}
          </div></div>
          <div className="form-section"><h3>TEAM & STACK <span>02</span></h3><div className="form-grid">
            <label className="form-field"><span>Status <b>*</b></span><select value={form.status} onChange={(event) => change('status', event.target.value)}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></label>
            {field('version', 'Version', 'v0.1.0')}
            {field('supervisor', 'Supervisor', 'Full name', { required: true })}
            {field('contributorsText', 'Contributors', 'Separate names with commas')}
            {field('toolsText', 'Tools & technologies', 'React, Python, PyTorch', { required: true })}
            {field('diagram', 'Diagram path', '/diagrams/project-flow.svg')}
          </div></div>
          <div className="form-section"><h3>PROJECT IMAGE <span>OPTIONAL</span></h3><div className="form-grid">
            <label className="form-field field-wide"><span>Existing image URL or public path</span><input value={form.image} onChange={(event) => { setImageFile(null); setImagePreview(event.target.value); change('image', event.target.value); change('imageName', '') }} placeholder="https://... or /screenshots/project.png"/></label>
            <label className="form-field field-wide"><span>Upload a new image <small>(PNG, JPG, WebP · max 10 MB)</small></span><input type="file" accept="image/png,image/jpeg,image/webp" onChange={selectImage}/><small className="image-help">New uploads go to the Supabase project-images bucket.</small>
              {imageError && <small className="field-error">{imageError}</small>}
              {imagePreview && <div className="image-preview-row"><img src={imagePreview} alt="Mockup preview"/><span>{imageFile?.name || form.imageName || 'Current image'}</span><button type="button" className="reset-button" onClick={removeImage}>Remove image</button></div>}
            </label>
          </div></div>
          <div className="form-section"><h3>NOTES & LINKS <span>04</span></h3><div className="form-grid">
            {field('modelNotes', 'Model notes', 'Models, approach, limitations...', { multiline: true })}
            {field('datasetNotes', 'Dataset notes', 'Source, size, license...', { multiline: true })}
            {field('repo', 'Repository URL', 'https://github.com/your-team/project')}
            {field('demo', 'Demo URL', 'https://your-project.vercel.app')}
            {field('docs', 'Documentation URL', 'https://...')}
            {field('modelCard', 'Model card URL', 'https://huggingface.co/...')}
          </div></div>
        </form>
      </div>
      <footer className="add-modal-footer"><span className="required-note"><b>*</b> Required fields</span><div><button type="button" className="button button-quiet" onClick={onClose} disabled={saving}>Cancel</button><button type="submit" form="mockup-form" className="button button-primary" disabled={saving}><FilePlus2 size={15}/>{saving ? imageFile ? 'Uploading image…' : 'Saving…' : initialItem ? 'Save changes' : 'Add mockup'}</button></div></footer>
    </section>
  </div>
}
