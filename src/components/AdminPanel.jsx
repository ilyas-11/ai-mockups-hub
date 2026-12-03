import { useEffect, useState } from 'react'
import { Settings2, X } from 'lucide-react'
import { getClubSettings, listProfiles, saveClubSettings, setProfileRole } from '../lib/supabase'
import { useLanguage } from '../hooks/useLanguage'

export default function AdminPanel({ onClose, onSettingsSaved }) {
  const { t } = useLanguage()
  const [settings, setSettings] = useState({ club_name: '', logo_url: '' })
  const [members, setMembers] = useState([])
  const [roles, setRoles] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  useEffect(() => {
    Promise.all([getClubSettings(), listProfiles()]).then(([club, profiles]) => {
      setSettings(club); setMembers(profiles); setRoles(Object.fromEntries(profiles.map((profile) => [profile.id, profile.role])))
    }).catch((err) => setError(String(err.message || '').toLowerCase().includes('row-level security') ? t('adminOnly') : err.message || t('requestError'))).finally(() => setLoading(false))
  }, [t])
  const saveSettings = async (event) => {
    event.preventDefault(); setSaving(true); setError(''); setNotice('')
    try { const saved = await saveClubSettings(settings); setSettings(saved); onSettingsSaved(saved); setNotice(t('settingsSaved')) } catch (err) { setError(String(err.message || '').toLowerCase().includes('row-level security') ? t('adminOnly') : err.message || t('requestError')) } finally { setSaving(false) }
  }
  const updateRole = async (id) => {
    setSaving(true); setError(''); setNotice('')
    try { const profile = await setProfileRole(id, roles[id]); setMembers((old) => old.map((item) => item.id === id ? profile : item)); setNotice(t('roleSaved')) } catch (err) { setError(String(err.message || '').toLowerCase().includes('row-level security') ? t('adminOnly') : err.message || t('requestError')) } finally { setSaving(false) }
  }
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="admin-title">
    <header className="modal-header"><div className="modal-breadcrumb"><span>{t('workspace')}</span><span>/</span><span>{t('adminSettings')}</span></div><button className="icon-button" onClick={onClose} aria-label={t('close')}><X size={18}/></button></header>
    <div className="admin-body"><div className="add-intro"><span className="add-icon"><Settings2 size={18}/></span><div><span className="eyebrow">ADMIN</span><h2 id="admin-title">{t('adminSettings')}</h2></div></div>
      {loading ? <div className="loading-state"><span className="loading-spinner"/>{t('loading')}</div> : <>
        <form onSubmit={saveSettings}><div className="form-section"><h3>{t('clubName')}</h3><div className="form-grid"><label className="form-field"><span>{t('clubName')}</span><input value={settings.club_name || ''} onChange={(e) => setSettings((old) => ({ ...old, club_name: e.target.value }))}/></label><label className="form-field"><span>{t('logoUrl')}</span><input value={settings.logo_url || ''} onChange={(e) => setSettings((old) => ({ ...old, logo_url: e.target.value }))} placeholder="/club-logo.svg"/></label></div><button className="button button-primary admin-save" disabled={saving}>{t('saveSettings')}</button></div></form>
        <div className="form-section"><h3>{t('memberRoles')}</h3>{members.length === 0 ? <p className="muted">{t('empty')}</p> : <div className="member-list">{members.map((member) => <div className="member-row" key={member.id}><span><strong>{member.email || member.id}</strong><small>{member.id}</small></span><select value={roles[member.id] || 'viewer'} onChange={(e) => setRoles((old) => ({ ...old, [member.id]: e.target.value }))}><option value="viewer">{t('viewer')}</option><option value="editor">{t('editor')}</option><option value="admin">{t('admin')}</option></select><button className="button button-quiet" disabled={saving || roles[member.id] === member.role} onClick={() => updateRole(member.id)}>{t('updateRole')}</button></div>)}</div>}</div>
      </>}
      {error && <div className="form-error-banner" role="alert">{error}</div>}{notice && <div className="admin-notice" role="status">{notice}</div>}
    </div>
  </section></div>
}
