import { Link } from 'react-router-dom'
import { ArrowLeft, Clock } from 'lucide-react'
import { Breadcrumbs, PageWrap } from '../components/ui'

export default function Placeholder({ title }) {
  return (
    <PageWrap>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: title }]} />

      <p className="text-sm tracking-[0.3em] text-orange-300">PAGE</p>
      <h1 className="text-3xl sm:text-5xl font-extrabold mt-2 tracking-tight bg-gradient-to-r from-white via-orange-200 to-sky-300 bg-clip-text text-transparent">{title}</h1>
      <p className="mt-3 text-lg text-slate-300">This page is not published yet.</p>

      <div className="glass p-8 mt-8 max-w-xl">
        <span className="inline-flex items-center gap-2 text-[10px] tracking-widest text-orange-300 border border-orange-400/40 bg-orange-500/10 rounded-full px-3 py-1">
          <Clock size={12} aria-hidden="true" />SOON
        </span>
        <p className="text-sm text-slate-400 mt-4">Nothing has been published here yet.</p>
        <Link to="/" className="btn-primary mt-6"><ArrowLeft size={14} />Back home</Link>
      </div>
    </PageWrap>
  )
}
