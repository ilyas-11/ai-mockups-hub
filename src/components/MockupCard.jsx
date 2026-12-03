import { ArrowUpRight, CalendarDays, UsersRound } from 'lucide-react'
import { statusClass } from '../data/mockupsData'
import { useLanguage } from '../hooks/useLanguage'
import { translateStatus } from '../i18n'

export default function MockupCard({ item, onOpen }) {
  const { t, language } = useLanguage()
  return <article className={`mockup-card ${item.accent || 'blue'}`} onClick={() => onOpen(item)} onKeyDown={(event) => event.key === 'Enter' && onOpen(item)} role="button" tabIndex={0} aria-label={`${item.title} — ${t('details')}`}>
    <div className={`card-visual visual-${item.visual || 'atlas'}`}>{item.image ? <><img className="card-image" src={item.image} alt="" onError={(event) => { event.currentTarget.hidden = true }}/><span className="card-image-shade"/></> : <><div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/><div className="visual-core"><span className="atlas-mark">✧</span></div></>}<span className="visual-label">{item.category || t('category')}</span><span className="visual-id">{String(item.id || 'new').slice(0, 2).toUpperCase()}</span><div className="visual-caption"><span className="caption-line"/><span>{item.visual === 'signal' ? 'TIME SERIES' : item.visual === 'canvas' ? 'VISION SYSTEMS' : item.visual === 'echo' ? 'AUDIO INTELLIGENCE' : item.visual === 'orbit' ? 'CLASSIFICATION' : 'AI RESEARCH'}</span></div></div>
    <div className="card-content"><div className="card-topline"><span className={`status-badge ${statusClass(item.status)}`}><i />{translateStatus(language, item.status)}</span><span className="version-label">{item.version}</span></div><h3>{item.title}</h3><p className="card-summary">{item.summary}</p><div className="tool-list">{(item.tools || []).slice(0, 3).map((tool) => <span className="tool-chip" key={tool}>{tool}</span>)}{item.tools?.length > 3 && <span className="tool-overflow">+{item.tools.length - 3}</span>}</div><div className="card-footer"><div className="card-meta"><span><UsersRound size={13}/>{item.supervisor || t('unassigned')}</span><span><CalendarDays size={13}/>{item.updated || t('recently')}</span></div><span className="card-open"><ArrowUpRight size={15}/></span></div></div>
  </article>
}
