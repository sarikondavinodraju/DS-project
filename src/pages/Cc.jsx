import { BookOpen, CalendarDays, UserRound } from 'lucide-react'
import cc, { totalPeriods } from '../data/cc'
import { Breadcrumbs, PageWrap } from '../components/ui'

const stats = [
  { label: 'Modules', value: cc.modules.length, Icon: BookOpen },
  { label: 'Total periods', value: totalPeriods, Icon: CalendarDays },
  { label: 'Faculty', value: cc.faculty, Icon: UserRound }
]

export default function Cc() {
  return (
    <PageWrap>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Subjects' }, { label: 'CC' }]} />

      <p className="text-sm tracking-[0.3em] text-orange-300">SUBJECT · CC</p>
      <h1 className="text-3xl sm:text-5xl font-extrabold mt-2 tracking-tight bg-gradient-to-r from-white via-orange-200 to-sky-300 bg-clip-text text-transparent">Cloud Computing (CC)</h1>
      <p className="mt-3 text-lg text-slate-300">Course handout for Cloud Computing.</p>

      <section className="grid sm:grid-cols-3 gap-3 mt-6 mb-10" aria-label="Course statistics">
        {stats.map(({ label, value, Icon }) => (
          <div key={label} className="glass p-5 flex items-center gap-4">
            <span className="h-11 w-11 rounded-xl bg-gradient-to-br from-orange-500/30 to-sky-500/30 grid place-items-center shrink-0" aria-hidden="true"><Icon size={20} /></span>
            <div className="min-w-0">
              <div className="text-2xl font-bold break-words">{value}</div>
              <div className="text-xs text-slate-400 mt-0.5">{label.toUpperCase()}</div>
            </div>
          </div>
        ))}
      </section>

      <section aria-labelledby="cho">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div>
            <h2 id="cho" className="text-xl font-semibold">Course Handout (CHO)</h2>
            <p className="text-sm text-slate-400 mt-1">{cc.modules.length} modules · {totalPeriods} periods</p>
          </div>
          <span className="chip">B.Tech. CSE (Data Science)</span>
        </div>

        <div className="space-y-4">
          {cc.modules.map((m) => (
            <article key={m.number} className="glass p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="text-xs tracking-widest text-orange-300">MODULE {m.number}</span>
                  <h3 className="text-xl font-semibold mt-1">{m.title}</h3>
                </div>
                <span className="chip">{m.periods} periods</span>
              </div>
              <div className="mt-4 space-y-2 text-sm text-slate-300">
                {m.topics.map((topic) => <p key={topic}>{topic}</p>)}
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageWrap>
  )
}
