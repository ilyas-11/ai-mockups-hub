import { Command, Plus, Search } from 'lucide-react'

export default function Navbar({ query, onQueryChange, onAdd, addDisabled = false }) {
  return <header className="navbar">
    <a className="brand" href="#top" aria-label="AI Mockups Hub home"><span className="brand-icon"><Command size={18}/></span><span>lab<span className="brand-slash">/</span>hub</span></a>
    <div className="nav-center"><span className="workspace-label"><span className="online-dot"/> RESEARCH WORKSPACE</span></div>
    <div className="nav-actions">
      <label className="search-box"><Search size={15}/><input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Search mockups..." aria-label="Search mockups"/><kbd>⌘ K</kbd></label>
      <button className="button button-primary add-button" onClick={onAdd} disabled={addDisabled} title={addDisabled ? 'Connect to Supabase before adding projects' : undefined}><Plus size={16}/><span>Add mockup</span></button>
    </div>
  </header>
}
