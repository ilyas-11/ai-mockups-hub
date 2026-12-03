import { RotateCcw, SlidersHorizontal } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { translateStatus } from '../i18n'
export default function FilterBar({ filters, setFilters, statuses, supervisors, tools, onReset, activeCount }) {
  const { t, language } = useLanguage()
  const select = (key, label, options) => <label className="filter-select"><span className="sr-only">{label}</span><select value={filters[key]} onChange={(e) => setFilters((old) => ({ ...old, [key]: e.target.value }))}><option value="">{label}</option>{options.map((x) => <option value={x} key={x}>{key === 'status' ? translateStatus(language, x) : x}</option>)}</select><span className="select-chevron">⌄</span></label>
  return <div className="filter-bar"><div className="filter-title"><SlidersHorizontal size={15} /><span>{t('filters')}</span>{activeCount > 0 && <span className="filter-count">{activeCount}</span>}</div><div className="filter-controls">{select('status', t('allStatuses'), statuses)}{select('supervisor', t('allSupervisors'), supervisors)}{select('tool', t('allTools'), tools)}</div><button className="reset-button" onClick={onReset}><RotateCcw size={13} /> {t('resetFilters')}</button></div>
}
