import { ArrowUpRight, Layers3, Sparkles, UsersRound, Wrench } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
export default function StatsRow({ items, total }) {
  const { t } = useLanguage()
  const labels = t('stats'); const hints = t('statsHints')
  const stats = [
    { value: total, icon: Layers3, color: 'stat-violet' },
    { value: items.filter((x) => x.status === 'Ready for Demo').length, icon: Sparkles, color: 'stat-mint' },
    { value: new Set(items.flatMap((x) => x.tools || [])).size, icon: Wrench, color: 'stat-blue' },
    { value: new Set(items.map((x) => x.supervisor).filter(Boolean)).size, icon: UsersRound, color: 'stat-amber' },
  ]
  return <section className="stats-grid" aria-label={t('workspace')}>{stats.map(({ value, icon: Icon, color }, i) => <article className="stat-card" key={labels[i]}><div className={`stat-icon ${color}`}><Icon size={17} /></div><div className="stat-content"><span className="stat-label">{labels[i]}</span><div className="stat-value-line"><strong>{value}</strong><span className="stat-hint">{hints[i]}</span></div></div><ArrowUpRight className="stat-arrow" size={15} /></article>)}</section>
}
