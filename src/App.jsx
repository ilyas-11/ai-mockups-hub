import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowDownWideNarrow, ArrowRight, Database, GitBranch, LayoutGrid, RotateCcw, Search, Sparkles } from 'lucide-react'
import Navbar from './components/Navbar'
import StatsRow from './components/StatsRow'
import FilterBar from './components/FilterBar'
import MockupCard from './components/MockupCard'
import MockupModal from './components/MockupModal'
import AddMockupModal from './components/AddMockupModal'
import AuthModal from './components/AuthModal'
import AdminPanel from './components/AdminPanel'
import { statuses, uniqueValues } from './data/mockupsData'
import { useAuth } from './hooks/useAuth'
import { useLanguage } from './hooks/useLanguage'
import { deleteProject, getClubSettings, isSupabaseConfigured, listProjects, supabaseConfigMessage, upsertProject } from './lib/supabase'
import './App.css'
import './calm-theme.css'

function errorText(error, t) {
  if (error?.code === '42P01' || error?.code === 'PGRST205') return t('schemaMissing')
  if (error?.message?.toLowerCase().includes('row-level security')) return t('permissionError')
  return error?.message || t('requestError')
}

export default function App() {
  const { t } = useLanguage()
  const { user, role, signIn, signOut, authLoading } = useAuth()
  const canEdit = role === 'editor' || role === 'admin'
  const canDelete = role === 'admin'
  const [mockups, setMockups] = useState([])
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState({ status: '', supervisor: '', tool: '' })
  const [selected, setSelected] = useState(null)
  const [adding, setAdding] = useState(false)
  const [editing, setEditing] = useState(null)
  const [authOpen, setAuthOpen] = useState(false)
  const [adminOpen, setAdminOpen] = useState(false)
  const [club, setClub] = useState({ club_name: '', logo_url: '/club-logo.svg' })
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(true)
  const [dataError, setDataError] = useState('')
  const [deleting, setDeleting] = useState(false)

  const loadProjects = useCallback(async () => {
    setLoading(true); setDataError('')
    if (!isSupabaseConfigured) { setDataError(supabaseConfigMessage); setLoading(false); return }
    try { setMockups(await listProjects()) } catch (error) { setDataError(errorText(error, t)) } finally { setLoading(false) }
  }, [t])
  useEffect(() => { const timer = window.setTimeout(loadProjects, 0); return () => window.clearTimeout(timer) }, [loadProjects])
  useEffect(() => { getClubSettings().then((data) => setClub({ logo_url: '/club-logo.svg', ...data })).catch(() => {}) }, [])
  useEffect(() => {
    const key = (event) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); document.querySelector('.search-box input')?.focus() } }
    window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key)
  }, [])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return mockups.filter((item) => {
      const searchable = [item.title, item.summary, item.description, item.supervisor, ...(item.contributors || []), ...(item.tools || [])].join(' ').toLowerCase()
      return (!needle || searchable.includes(needle)) && (!filters.status || item.status === filters.status) && (!filters.supervisor || item.supervisor === filters.supervisor) && (!filters.tool || item.tools?.includes(filters.tool))
    })
  }, [mockups, query, filters])
  const activeCount = Object.values(filters).filter(Boolean).length
  const reset = () => { setFilters({ status: '', supervisor: '', tool: '' }); setQuery('') }
  const showNotice = (message) => { setNotice(message); window.setTimeout(() => setNotice(''), 3000) }
  const addMockup = async (item) => { if (!canEdit) return; const saved = await upsertProject(item); setMockups((old) => [saved, ...old.filter((project) => project.id !== saved.id)]); reset(); showNotice(t('projectAdded')) }
  const saveMockup = async (item) => { if (!canEdit) return; const saved = await upsertProject(item); setMockups((old) => old.map((project) => project.id === saved.id ? saved : project)); setSelected(saved); reset(); showNotice(t('projectSaved')) }
  const removeMockup = async (item) => {
    if (!canDelete || !window.confirm(`Delete “${item.title}”?`)) return
    setDeleting(true); setDataError('')
    try { await deleteProject(item.id); setMockups((old) => old.filter((project) => project.id !== item.id)); setSelected(null); showNotice(t('projectDeleted')) }
    catch (error) { setDataError(errorText(error, t)) } finally { setDeleting(false) }
  }
  const openAdd = () => { if (canEdit) { setEditing(null); setAdding(true) } }

  return <div className="app-shell" id="top">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <Navbar query={query} onQueryChange={setQuery} onAdd={openAdd} addDisabled={!isSupabaseConfigured || loading || authLoading} logoUrl={club.logo_url} clubName={club.club_name} role={role} user={user} onSignIn={() => setAuthOpen(true)} onSignOut={signOut} onAdmin={() => role === 'admin' && setAdminOpen(true)}/>
    <main className="main-content">
      {!isSupabaseConfigured && <div className="connection-banner" role="alert"><Database size={16}/><span>{supabaseConfigMessage}</span></div>}
      {dataError && isSupabaseConfigured && <div className="connection-banner" role="alert"><Database size={16}/><span>{dataError}</span><button onClick={loadProjects} disabled={loading}>{loading ? t('loading') : t('retry')}</button></div>}
      <section className="welcome-section"><div className="welcome-copy"><div className="eyebrow"><span className="eyebrow-line"/>{t('eyebrow')}</div><h1>{t('title')}</h1><p className="welcome-description">{t('intro')}</p><div className="welcome-meta"><span><span className="online-dot"/> {t('workspace').toUpperCase()}</span><span className="meta-divider"/><span><Database size={13}/> {mockups.length} {t('projectsCount').toUpperCase()}</span></div></div><div className="welcome-mark"><div className="mark-ring ring-one"/><div className="mark-ring ring-two"/><div className="mark-core"><Sparkles size={25}/></div><span className="mark-label mark-label-top">AI / LAB</span><span className="mark-label mark-label-bottom">{t('exploreBuildShare').toUpperCase()}</span><span className="mark-point point-one"/><span className="mark-point point-two"/></div></section>
      <StatsRow items={mockups} total={mockups.length}/>
      <section className="collection-section"><div className="section-heading"><div><div className="eyebrow section-eyebrow"><span className="eyebrow-line"/> {t('collection')}</div><h2>{t('explore')} <span className="result-count">{filtered.length.toString().padStart(2, '0')}</span></h2></div><div className="collection-tools"><span className="sort-label"><ArrowDownWideNarrow size={14}/> {t('recent')}</span><span className="view-toggle" aria-label="Grid view"><LayoutGrid size={15}/></span></div></div>
        <FilterBar filters={filters} setFilters={setFilters} statuses={statuses} supervisors={uniqueValues(mockups, 'supervisor')} tools={uniqueValues(mockups, 'tools')} onReset={reset} activeCount={activeCount}/>
        {loading ? <div className="loading-state"><span className="loading-spinner"/>{t('loading')}</div> : filtered.length ? <div className="mockup-grid">{filtered.map((item) => <MockupCard key={item.id} item={item} onOpen={setSelected}/>)}</div> : <div className="empty-state"><div className="empty-icon"><Search size={20}/></div><h3>{dataError ? t('projectsUnavailable') : t('noProjects')}</h3><p>{dataError ? t('projectsUnavailable') : t('noProjectsHint')}</p>{canEdit && !dataError && <button className="button button-primary" onClick={openAdd}><span>＋</span> {t('add')}</button>}</div>}
        <div className="collection-footer"><span>{t('showing')} <b>{filtered.length}</b> {t('of')} <b>{mockups.length}</b></span><span className="footer-center"><span className="online-dot"/> {t('supabase').toUpperCase()}</span><button onClick={loadProjects} disabled={loading}><RotateCcw size={12}/> {t('refresh')}</button></div>
      </section>
      <section className="contribute-banner"><div className="contribute-icon"><GitBranch size={19}/></div><div><h3>{t('contributeTitle')}</h3><p>{t('contributeText')}</p></div>{canEdit && <button className="contribute-button" onClick={openAdd}>{t('add')} <ArrowRight size={15}/></button>}<span className="banner-orbit banner-orbit-a"/><span className="banner-orbit banner-orbit-b"/></section>
      <footer className="page-footer"><span>{club.club_name || t('brand')} <span className="footer-copyright">© 2026</span></span><span>{t('footer').toUpperCase()}</span></footer>
    </main>
    {selected && <MockupModal key={selected.id} item={selected} deleting={deleting} canEdit={canEdit} canDelete={canDelete} onClose={() => setSelected(null)} onEdit={(item) => { setSelected(null); setEditing(item); setAdding(true) }} onDelete={removeMockup}/>}
    {adding && canEdit && <AddMockupModal key={editing?.id || 'new'} initialItem={editing} onClose={() => { setAdding(false); setEditing(null) }} onAdd={addMockup} onSave={saveMockup}/>}
    {authOpen && <AuthModal onClose={() => setAuthOpen(false)} onSignIn={signIn}/>}
    {adminOpen && canDelete && <AdminPanel onClose={() => setAdminOpen(false)} onSettingsSaved={setClub}/>}
    {notice && <div className="toast"><span className="online-dot"/>{notice}</div>}
  </div>
}
