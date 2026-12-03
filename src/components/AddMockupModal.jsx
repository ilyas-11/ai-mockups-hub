import { useEffect, useMemo, useState } from 'react'
import { Check, Copy, FilePlus2, X } from 'lucide-react'
import { statuses } from '../data/mockupsData'
import { uploadProjectImage } from '../lib/supabase'
import { useLanguage } from '../hooks/useLanguage'
import { translateStatus } from '../i18n'

const fresh = { title: '', category: '', summary: '', description: '', goal: '', status: 'In Progress', version: 'v0.1.0', supervisor: '', contributorsText: '', toolsText: '', diagram: '', image: '', imageName: '', modelNotes: '', datasetNotes: '', repo: '', demo: '', docs: '', modelCard: '' }
const IMAGE_LIMIT = 10 * 1024 * 1024
function fromProject(item) { return item ? { ...fresh, ...item, contributorsText: (item.contributors || []).join(', '), toolsText: (item.tools || []).join(', '), repo: item.links?.repo || '', demo: item.links?.demo || '', docs: item.links?.docs || '', modelCard: item.links?.modelCard || '' } : fresh }

export default function AddMockupModal({ onClose, onAdd, onSave, initialItem = null }) {
  const { t, language } = useLanguage()
  const [form, setForm] = useState(() => fromProject(initialItem))
  const [imageFile, setImageFile] = useState(null)
  const [preview, setPreview] = useState(initialItem?.image || '')
  const [error, setError] = useState('')
  const [imageError, setImageError] = useState('')
  const [attempted, setAttempted] = useState(false)
  const [saving, setSaving] = useState(false)
  const [copied, setCopied] = useState(false)
  const record = useMemo(() => ({
    id: initialItem?.id || form.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'new-project',
    title: form.title.trim(), category: form.category.trim() || 'AI experiment', summary: form.summary.trim(), description: form.description.trim(), goal: form.goal.trim(),
    status: form.status, version: form.version.trim(), supervisor: form.supervisor.trim(), contributors: form.contributorsText.split(',').map((x) => x.trim()).filter(Boolean),
    tools: form.toolsText.split(',').map((x) => x.trim()).filter(Boolean), diagram: form.diagram.trim(), image: form.image.trim(), imageName: form.imageName,
    modelNotes: form.modelNotes.trim(), datasetNotes: form.datasetNotes.trim(), links: { repo: form.repo.trim(), demo: form.demo.trim(), docs: form.docs.trim(), modelCard: form.modelCard.trim() }, accent: initialItem?.accent || 'blue', visual: initialItem?.visual || 'atlas',
  }), [form, initialItem])
  useEffect(() => { document.body.style.overflow = 'hidden'; const esc = (event) => event.key === 'Escape' && !saving && onClose(); window.addEventListener('keydown', esc); return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', esc); if (preview.startsWith('blob:')) URL.revokeObjectURL(preview) } }, [onClose, preview, saving])
  const set = (key, value) => setForm((old) => ({ ...old, [key]: value }))
  const field = (key, label, placeholder = '', { required = false, wide = false, multiline = false } = {}) => <label className={`form-field ${wide ? 'field-wide' : ''}`} key={key}><span>{label}{required && <b> *</b>}</span>{multiline ? <textarea rows={3} value={form[key]} placeholder={placeholder} onChange={(event) => set(key, event.target.value)}/> : <input value={form[key]} placeholder={placeholder} onChange={(event) => set(key, event.target.value)}/ >}{attempted && required && !form[key].trim() && <small className="field-error">{language === 'ar' ? 'هذا الحقل مطلوب.' : 'This field is required.'}</small>}</label>
  const submit = async (event) => {
    event.preventDefault(); setAttempted(true); setError('')
    if (!form.title.trim() || !form.summary.trim() || !form.supervisor.trim() || !form.toolsText.trim()) return
    setSaving(true)
    try { const payload = { ...record, id: record.id === 'new-project' ? `project-${Date.now()}` : record.id, updated: new Date().toISOString().slice(0, 10) }; const project = imageFile ? { ...payload, ...await uploadProjectImage(imageFile, payload.id) } : payload; if (initialItem) await onSave(project); else await onAdd(project); onClose() }
    catch (err) { const message = String(err.message || '').toLowerCase(); setError(message.includes('bucket not found') ? (language === 'ar' ? 'حاوية الصور غير موجودة. شغّل supabase/schema.sql في محرر SQL في Supabase.' : 'The image bucket is missing. Run supabase/schema.sql in the Supabase SQL Editor.') : message.includes('row-level security') ? t('permissionError') : err.message || t('requestError')) }
    finally { setSaving(false) }
  }
  const chooseImage = (event) => { const file = event.target.files?.[0]; if (!file) return; if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) { setImageError(language === 'ar' ? 'اختر صورة PNG أو JPG أو WebP.' : 'Choose a PNG, JPG, or WebP image.'); return } if (file.size > IMAGE_LIMIT) { setImageError(language === 'ar' ? 'الحد الأقصى 10 ميغابايت.' : 'Maximum image size is 10 MB.'); return } if (preview.startsWith('blob:')) URL.revokeObjectURL(preview); setImageFile(file); setPreview(URL.createObjectURL(file)); set('imageName', file.name); setImageError(''); event.target.value = '' }
  const snippet = `export const newProject = ${JSON.stringify(record, null, 2)};`
  const copySnippet = async () => { await navigator.clipboard.writeText(snippet); setCopied(true); window.setTimeout(() => setCopied(false), 1600) }
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && !saving && onClose()}><section className="add-modal" role="dialog" aria-modal="true" aria-labelledby="add-title">
    <header className="modal-header"><div className="modal-breadcrumb">{t('workspace')} / {initialItem ? t('edit') : t('add')}</div><button className="icon-button" onClick={onClose} aria-label={t('close')} disabled={saving}><X size={18}/></button></header>
    <div className="add-modal-body"><div className="add-intro"><span className="add-icon"><FilePlus2 size={18}/></span><div><span className="eyebrow">{t('collection')}</span><h2 id="add-title">{initialItem ? t('editTitle') : t('addTitle')}</h2><p>{t('addIntro')}</p></div></div>
      {error && <div className="form-error-banner" role="alert">{error}</div>}
      <form id="project-form" onSubmit={submit} noValidate>
        <div className="form-section"><h3>{t('projectDetails')} <span>01</span></h3><div className="form-grid">{field('title', t('titleLabel'), 'e.g. Research Copilot', { required: true })}{field('category', t('category'), 'Knowledge systems')}{field('summary', t('summary'), '', { required: true, wide: true, multiline: true })}{field('description', t('description'), '', { wide: true, multiline: true })}{field('goal', t('goalLabel'), '', { wide: true, multiline: true })}</div></div>
        <div className="form-section"><h3>{t('teamStack')} <span>02</span></h3><div className="form-grid"><label className="form-field"><span>{t('status')}</span><select value={form.status} onChange={(event) => set('status', event.target.value)}>{statuses.map((value) => <option key={value} value={value}>{translateStatus(language, value)}</option>)}</select></label>{field('version', t('version'), 'v0.1.0')}{field('supervisor', t('supervisor'), '', { required: true })}{field('contributorsText', t('contributorsLabel'), language === 'ar' ? 'أسماء مفصولة بفواصل' : 'Separate names with commas')}{field('toolsText', t('toolsLabel'), 'React, Python, PyTorch', { required: true })}{field('diagram', t('diagramPath'), '/diagrams/project-flow.svg')}</div></div>
        <div className="form-section"><h3>{t('projectImage')}</h3><div className="form-grid"><label className="form-field field-wide"><span>{t('imageUrl')}</span><input value={form.image} onChange={(event) => { setImageFile(null); setPreview(event.target.value); set('image', event.target.value); set('imageName', '') }} placeholder="https://... or /screenshots/project.png"/></label><label className="form-field field-wide"><span>{t('uploadImage')}</span><input type="file" accept="image/png,image/jpeg,image/webp" onChange={chooseImage}/><small className="image-help">PNG, JPG, WebP · max 10 MB</small>{imageError && <small className="field-error">{imageError}</small>}{preview && <div className="image-preview-row"><img src={preview} alt={t('image')}/><span>{imageFile?.name || form.imageName || t('image')}</span><button type="button" className="reset-button" onClick={() => { if (preview.startsWith('blob:')) URL.revokeObjectURL(preview); setImageFile(null); setPreview(''); set('image', ''); set('imageName', '') }}>{language === 'ar' ? 'إزالة' : 'Remove'}</button></div>}</label></div></div>
        <div className="form-section"><h3>{t('notesLinks')}</h3><div className="form-grid">{field('modelNotes', t('modelNotesLabel'), '', { multiline: true })}{field('datasetNotes', t('datasetNotesLabel'), '', { multiline: true })}{field('repo', t('repoUrl'), 'https://github.com/...')}{field('demo', t('demoUrl'), 'https://...')}{field('docs', t('docsUrl'), 'https://...')}{field('modelCard', t('modelCardUrl'), 'https://huggingface.co/...')}</div></div>
      </form>
      <section className="snippet-panel"><div className="snippet-header"><div><FilePlus2 size={13}/><span>JavaScript</span></div><button type="button" className="copy-button" onClick={copySnippet}>{copied ? <Check size={12}/> : <Copy size={12}/>} {copied ? t('copied') : t('copy')}</button></div><textarea className="snippet-code" readOnly value={snippet} aria-label="Project JSON snippet"/></section>
    </div>
    <footer className="add-modal-footer"><span className="required-note"><b>*</b> {t('required')}</span><div><button type="button" className="button button-quiet" onClick={onClose} disabled={saving}>{t('cancel')}</button><button type="submit" form="project-form" className="button button-primary" disabled={saving}><FilePlus2 size={15}/>{saving ? (language === 'ar' ? 'جارٍ الحفظ...' : 'Saving...') : initialItem ? t('save') : t('add')}</button></div></footer>
  </section></div>
}
