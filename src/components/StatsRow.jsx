import { ArrowUpRight, Layers3, Sparkles, UsersRound, Wrench } from 'lucide-react'
export default function StatsRow({ items, total }) {
  const stats = [
    { label: 'Total mockups', value: total, icon: Layers3, hint: 'across all projects', color: 'stat-violet' },
    { label: 'Ready for demo', value: items.filter((x) => x.status === 'Ready for Demo').length, icon: Sparkles, hint: 'ready to explore', color: 'stat-mint' },
    { label: 'Tools in use', value: new Set(items.flatMap((x) => x.tools || [])).size, icon: Wrench, hint: 'in the stack', color: 'stat-blue' },
    { label: 'Supervisors', value: new Set(items.map((x) => x.supervisor).filter(Boolean)).size, icon: UsersRound, hint: 'guiding the work', color: 'stat-amber' },
  ]
  return <section className="stats-grid" aria-label="Workspace statistics">{stats.map(({ label, value, icon: Icon, hint, color }) => <article className="stat-card" key={label}><div className={`stat-icon ${color}`}><Icon size={17} /></div><div className="stat-content"><span className="stat-label">{label}</span><div className="stat-value-line"><strong>{value}</strong><span className="stat-hint">{hint}</span></div></div><ArrowUpRight className="stat-arrow" size={15} /></article>)}</section>
}
