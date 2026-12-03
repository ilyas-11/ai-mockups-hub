import { Command, LogIn, LogOut, Plus, Search, Settings2 } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'

export default function Navbar({ query, onQueryChange, onAdd, addDisabled = false, logoUrl, clubName, role = 'viewer', user, onSignIn, onSignOut, onAdmin }) {
  const { t, language, setLanguage } = useLanguage()
  return <header className="navbar">
    <a className="brand" href="#top" aria-label={`${clubName || t('brand')} home`}>{logoUrl ? <img className="club-logo" src={logoUrl} alt={t('clubLogo')} onError={(event) => { event.currentTarget.hidden = true }}/> : <span className="brand-icon"><Command size={18}/></span>}<span>{clubName || <>lab<span className="brand-slash">/</span>hub</>}</span></a>
    <div className="nav-center"><span className="workspace-label"><span className="online-dot"/> {t('workspace').toUpperCase()}</span></div>
    <div className="nav-actions">
      <label className="search-box"><Search size={15}/><input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder={t('search')} aria-label={t('search')}/></label>
      <div className="language-switch" aria-label={t('language')}><button aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button><button aria-pressed={language === 'ar'} onClick={() => setLanguage('ar')}>AR</button></div>
      {role !== 'viewer' && <button className="button button-primary add-button" onClick={onAdd} disabled={addDisabled}><Plus size={16}/><span>{t('add')}</span></button>}
      {role === 'admin' && <button className="icon-button nav-admin" onClick={onAdmin} title={t('adminSettings')} aria-label={t('adminSettings')}><Settings2 size={16}/></button>}
      {user ? <button className="auth-button" onClick={onSignOut} title={user.email || t('signOut')}><LogOut size={15}/><span>{t('signOut')}</span><small>{t(role)}</small></button> : <button className="auth-button" onClick={onSignIn}><LogIn size={15}/><span>{t('signIn')}</span></button>}
    </div>
  </header>
}
