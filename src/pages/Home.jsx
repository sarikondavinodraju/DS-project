import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Briefcase, Cloud, FlaskConical, FolderKanban, Trophy, Wrench } from 'lucide-react'
import student from '../data/student'
import { site } from '../data/site'
import { PageWrap } from '../components/ui'

const cards = [
  { label: 'SUBJECT · CC', name: 'Cloud Computing', to: '/cc', description: 'Course handout, modules and periods.', Icon: Cloud },
  { label: 'SUBJECT · DS', name: 'Data Science Lab', to: '/ds', description: 'Modules, experiments and the toolkit.', Icon: FlaskConical },
  { label: 'EVENT', name: 'Hackathon', to: '/hackathon', description: 'Event notes and submissions.', Icon: Trophy },
  { label: 'WORK', name: 'Projects', to: '/projects', description: 'Course projects and write-ups.', Icon: FolderKanban },
  { label: 'PRACTICE', name: 'Skills', to: '/skills', description: 'Technologies practised so far.', Icon: Wrench },
  { label: 'PLANNING', name: 'Career', to: '/career', description: 'Internships and career preparation.', Icon: Briefcase }
]

export default function Home() {
  return (
    <PageWrap>
      <section className="mb-10 max-w-3xl">
        <p className="text-sm tracking-[0.3em] text-orange-300">STUDENT RECORD · {site.year}</p>
        <h1 className="text-4xl sm:text-6xl font-extrabold mt-3 tracking-tight bg-gradient-to-r from-white via-orange-200 to-sky-300 bg-clip-text text-transparent">{student.name}</h1>
        <p className="mt-4 text-lg text-slate-300">Coursework, experiments and notes, organised by subject.</p>
      </section>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {cards.map(({ label, name, to, description, Icon }, i) => (
          <motion.div key={to} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} whileHover={{ y: -4 }}>
            <Link to={to} className="glass p-6 flex flex-col gap-4 h-full hover:border-orange-400/40 transition-colors group">
              <span className="h-11 w-11 rounded-xl bg-gradient-to-br from-orange-500/30 to-sky-500/30 grid place-items-center" aria-hidden="true"><Icon size={22} /></span>
              <div>
                <p className="text-[10px] tracking-[0.25em] text-orange-300">{label}</p>
                <h2 className="text-xl font-semibold mt-1">{name}</h2>
              </div>
              <p className="text-sm text-slate-400 flex-1">{description}</p>
              <span className="inline-flex items-center gap-2 text-sm text-sky-300">Open <ArrowRight size={14} className="transition group-hover:translate-x-0.5" /></span>
            </Link>
          </motion.div>
        ))}
      </div>
    </PageWrap>
  )
}
