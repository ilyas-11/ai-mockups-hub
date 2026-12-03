import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowDownWideNarrow, ArrowRight, Database, GitBranch, LayoutGrid, RotateCcw, Search, Sparkles } from 'lucide-react'
import Navbar from './components/Navbar'
import StatsRow from './components/StatsRow'
import FilterBar from './components/FilterBar'
import MockupCard from './components/MockupCard'
import MockupModal from './components/MockupModal'
import AddMockupModal from './components/AddMockupModal'
import { statuses, uniqueValues } from './data/mockupsData'
import { deleteProject, isSupabaseConfigured, listProjects, supabaseConfigMessage, upsertProject } from './lib/supabase'
import './App.css'

function errorText(error) {
  if (error?.code === '42P01' || error?.code === 'PGRST205') return 'The projects table is missing. Run supabase/schema.sql in the Supabase SQL Editor.'
  if (error?.message?.includes('row-level security')) return 'Supabase blocked this action. Check the table and Storage policies in supabase/schema.sql.'
  return error?.message || 'Something went wrong while contacting Supabase.'
}

export default function App() {
  const [mockups, setMockups] = useState([])
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState({ status: '', supervisor: '', tool: '' })
  const [selected, setSelected] = useState(null)
  const [adding, setAdding] = useState(false)
  const [editing, setEditing] = useState(null)
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(true)
  const [dataError, setDataError] = useState('')
  const [deleting, setDeleting] = useState(false)

  const loadProjects = useCallback(async () => {
    setLoading(true)
    setDataError('')
    if (!isSupabaseConfigured) {
      setDataError(supabaseConfigMessage)
      setLoading(false)
      return
    }
    try {
      setMockups(await listProjects())
    } catch (error) {
      setDataError(errorText(error))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => { loadProjects() }, 0)
    return () => window.clearTimeout(timer)
  }, [loadProjects])
  useEffect(() => {
    const key = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        document.querySelector('.search-box input')?.focus()
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return mockups.filter((item) => {
      const searchable = [item.title, item.summary, item.description, item.supervisor, ...(item.contributors || []), ...(item.tools || [])].join(' ').toLowerCase()
      return (!q || searchable.includes(q)) && (!filters.status || item.status === filters.status) && (!filters.supervisor || item.supervisor === filters.supervisor) && (!filters.tool || item.tools?.includes(filters.tool))
    })
  }, [mockups, query, filters])

  const activeCount = Object.values(filters).filter(Boolean).length
  const reset = () => { setFilters({ status: '', supervisor: '', tool: '' }); setQuery('') }
  const showNotice = (message) => { setNotice(message); window.setTimeout(() => setNotice(''), 3000) }

  const addMockup = async (item) => {
    const saved = await upsertProject(item)
    setMockups((old) => [saved, ...old.filter((project) => project.id !== saved.id)])
    reset()
    showNotice('Mockup added to the shared workspace')
  }

  const saveMockup = async (item) => {
    const saved = await upsertProject(item)
    setMockups((old) => old.map((project) => project.id === saved.id ? saved : project))
    setSelected(saved)
    reset()
    showNotice('Mockup changes saved')
  }

  const removeMockup = async (item) => {
    if (!window.confirm(`Delete “${item.title}” from the shared workspace? This cannot be undone.`)) return
    setDeleting(true)
    setDataError('')
    try {
      await deleteProject(item.id)
      setMockups((old) => old.filter((project) => project.id !== item.id))
      setSelected(null)
      showNotice('Mockup deleted from the shared workspace')
    } catch (error) {
      setDataError(errorText(error))
    } finally {
      setDeleting(false)
    }
  }

  const tools = uniqueValues(mockups, 'tools')
  const openAdd = () => { setEditing(null); setAdding(true) }

  return <div className="app-shell" id="top">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <Navbar query={query} onQueryChange={setQuery} onAdd={openAdd} addDisabled={!isSupabaseConfigured || loading}/>
    <main className="main-content">
      {!isSupabaseConfigured && <div className="connection-banner" role="alert"><Database size={16}/><span>{supabaseConfigMessage}</span></div>}
      {dataError && isSupabaseConfigured && <div className="connection-banner" role="alert"><Database size={16}/><span>{dataError}</span><button onClick={loadProjects} disabled={loading}>{loading ? 'Retrying…' : 'Retry'}</button></div>}
      <section className="welcome-section">
        <div className="welcome-copy"><div className="eyebrow"><span className="eyebrow-line"/>AI RESEARCH & DEVELOPMENT <span className="eyebrow-divider">/</span> PROJECT DIRECTORY</div><h1>Ideas in motion<span className="title-period">.</span></h1><p className="welcome-description">A shared space for the experiments, prototypes, and ideas shaping what comes next.</p><div className="welcome-meta"><span><span className="online-dot"/> TEAM WORKSPACE</span><span className="meta-divider"/><span><Database size={13}/> {mockups.length} PROJECTS DOCUMENTED</span></div></div>
        <div className="welcome-mark"><div className="mark-ring ring-one"/><div className="mark-ring ring-two"/><div className="mark-core"><Sparkles size={25}/></div><span className="mark-label mark-label-top">AI / LAB</span><span className="mark-label mark-label-bottom">EXPLORE · BUILD · SHARE</span><span className="mark-point point-one"/><span className="mark-point point-two"/></div>
      </section>
      <StatsRow items={mockups} total={mockups.length}/>
      <section className="collection-section">
        <div className="section-heading"><div><div className="eyebrow section-eyebrow"><span className="eyebrow-line"/> THE COLLECTION</div><h2>Explore mockups <span className="result-count">{filtered.length.toString().padStart(2, '0')}</span></h2></div><div className="collection-tools"><span className="sort-label"><ArrowDownWideNarrow size={14}/> RECENTLY UPDATED</span><span className="view-toggle" aria-label="Grid view selected"><LayoutGrid size={15}/></span></div></div>
        <FilterBar filters={filters} setFilters={setFilters} statuses={statuses} supervisors={uniqueValues(mockups, 'supervisor')} tools={tools} onReset={reset} activeCount={activeCount}/>
        {loading ? <div className="loading-state"><span className="loading-spinner"/>Loading projects from Supabase…</div> : filtered.length ? <div className="mockup-grid">{filtered.map((item) => <MockupCard key={item.id} item={item} onOpen={setSelected}/>)}</div> : <div className="empty-state"><div className="empty-icon"><Search size={20}/></div><h3>{dataError ? 'Projects are unavailable' : 'No mockups found'}</h3><p>{dataError ? 'Check the Supabase settings, then retry the connection.' : 'Try adjusting your search or add the first project to this shared catalog.'}</p>{!dataError && <button className="button button-primary" onClick={openAdd} disabled={!isSupabaseConfigured}><span>＋</span> Add a mockup</button>}</div>}
        <div className="collection-footer"><span>SHOWING <b>{filtered.length}</b> OF <b>{mockups.length}</b> MOCKUPS</span><span className="footer-center"><span className="online-dot"/> SUPABASE WORKSPACE</span><button onClick={loadProjects} disabled={loading}><RotateCcw size={12}/> Refresh projects</button></div>
      </section>
      <section className="contribute-banner"><div className="contribute-icon"><GitBranch size={19}/></div><div><h3>Built by the team, for the team.</h3><p>Want to contribute? Add your mockup and share it with the lab.</p></div><button className="contribute-button" onClick={openAdd} disabled={!isSupabaseConfigured}>Contribute a mockup <ArrowRight size={15}/></button><span className="banner-orbit banner-orbit-a"/><span className="banner-orbit banner-orbit-b"/></section>
      <footer className="page-footer"><span>LAB<span className="brand-slash">/</span>HUB <span className="footer-copyright">© 2026 RESEARCH WORKSPACE</span></span><span>MADE FOR CURIOSITY <Sparkles size={12}/></span></footer>
    </main>
    {selected && <MockupModal key={selected.id} item={selected} deleting={deleting} onClose={() => setSelected(null)} onEdit={(item) => { setSelected(null); setEditing(item); setAdding(true) }} onDelete={removeMockup}/ >}
    {adding && <AddMockupModal key={editing?.id || 'new'} initialItem={editing} onClose={() => { setAdding(false); setEditing(null) }} onAdd={addMockup} onSave={saveMockup}/ >}
    {notice && <div className="toast"><span className="online-dot"/>{notice}</div>}
  </div>
}
