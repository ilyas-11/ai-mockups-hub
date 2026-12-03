import { useState } from 'react'
import { LockKeyhole, X } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'

export default function AuthModal({ onClose, onSignIn }) {
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (event) => {
    event.preventDefault(); setBusy(true); setError('')
    try { await onSignIn(email, password); onClose() } catch { setError(t('loginError')) } finally { setBusy(false) }
  }
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
    <header className="modal-header"><div className="modal-breadcrumb">{t('workspace')}</div><button className="icon-button" onClick={onClose} aria-label={t('close')}><X size={18}/></button></header>
    <form className="auth-form" onSubmit={submit}><span className="add-icon"><LockKeyhole size={18}/></span><h2 id="auth-title">{t('loginTitle')}</h2>
      <label className="form-field"><span>{t('email')}</span><input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)}/></label>
      <label className="form-field"><span>{t('password')}</span><input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)}/></label>
      {error && <div className="form-error-banner" role="alert">{error}</div>}<p>{t('loginHint')}</p><button className="button button-primary" disabled={busy}>{busy ? t('loading') : t('login')}</button>
    </form>
  </section></div>
}
