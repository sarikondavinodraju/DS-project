import { Fragment, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { useStore } from '../context/Store'
import { buildIndex, search } from '../utils/search'

export default function SearchBar({ autoFocus, onDone, large, palette = false }) {
  const { experiments } = useStore()
  const index = useMemo(() => buildIndex(experiments), [experiments])
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const nav = useNavigate()
  const ref = useRef()
  const results = useMemo(() => search(index, q), [index, q])
  const shown = q || palette ? results : []
  const open = !!q || (palette && results.length > 0)
  const go = (r) => { nav(r.to); setQ(''); onDone?.() }
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, shown.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) }
    else if (e.key === 'Enter' && shown[active]) go(shown[active])
    else if (e.key === 'Escape') { setQ(''); onDone?.() }
  }

  const item = (r, i, showType = true) => (
    <li key={r.to + r.title + i} role="option" aria-selected={i === active}>
      <button onClick={() => go(r)} onMouseEnter={() => setActive(i)} className={`w-full text-left px-3 py-2 rounded-xl ${i === active ? 'bg-white/10' : ''}`}>
        {showType && <span className="text-[10px] tracking-widest text-orange-300">{r.type}</span>}
        <span className="block font-medium">{r.title}</span>
        <span className="block text-xs text-slate-400">{r.sub}</span>
      </button>
    </li>
  )

  return (
    <div className="relative">
      <div className={`glass flex items-center gap-3 px-4 ${large ? 'py-4' : 'py-2.5'} focus-within:border-orange-400`}>
        <Search size={20} className="text-orange-300 shrink-0" aria-hidden="true" />
        <input ref={ref} autoFocus={autoFocus} value={q} onChange={(e) => { setQ(e.target.value); setActive(0) }} onKeyDown={onKey}
          placeholder="Search pages, experiments, modules, tools..." aria-label="Search" role="combobox" aria-expanded={open} aria-controls="search-results"
          className="bg-transparent outline-none flex-1 min-w-0 placeholder:text-slate-500" />
        {q && <button onClick={() => { setQ(''); ref.current?.focus() }} aria-label="Clear search" className="text-slate-400 hover:text-white"><X size={18} /></button>}
      </div>
      {open && (
          <motion.ul key="search-results" id="search-results" role="listbox" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
            className="absolute z-40 left-0 right-0 mt-2 glass !bg-[#0b1226]/95 max-h-[70vh] overflow-y-auto p-2">
            {q && results.length === 0 && <li className="p-4 text-sm text-slate-400">No results found. Try another search.</li>}
            {!q && palette && results.map((r, i) => (
              <Fragment key={`quick-${r.to}-${r.title}-${i}`}>
                {(i === 0 || results[i - 1].type !== r.type) && (
                  <li role="presentation" className="px-3 pt-2 pb-1 text-[10px] tracking-widest text-slate-500">{r.type}</li>
                )}
                {item(r, i, false)}
              </Fragment>
            ))}
            {q && results.map((r, i) => item(r, i))}
            {palette && (
              <li role="presentation" className="mt-1 px-3 py-2 border-t border-white/10 text-[10px] tracking-widest text-slate-500 flex justify-between">
                <span>Ctrl K</span><span>Esc to close</span>
              </li>
            )}
          </motion.ul>
        )}
    </div>
  )
}
