import { Link } from 'react-router-dom'
import { ArrowRight, GraduationCap } from 'lucide-react'
import student from '../data/student'
import { site } from '../data/site'
import StudentAvatar from '../components/StudentAvatar'
import { Breadcrumbs, PageWrap } from '../components/ui'

const isReal = (value) => value && !String(value).startsWith('YOUR_') && String(value) !== 'FACULTY DESIGNATION'

const Row = ({ k, v }) => (
  <div>
    <dt className="text-xs text-slate-400">{k}</dt>
    <dd className="font-medium break-words">{v}</dd>
  </div>
)

export default function Profile() {
  return (
    <PageWrap>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Profile' }]} />

      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm tracking-[0.3em] text-orange-300">STUDENT · PROFILE</p>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-2 tracking-tight bg-gradient-to-r from-white via-orange-200 to-sky-300 bg-clip-text text-transparent">{student.name}</h1>
          <p className="mt-3 text-lg text-slate-300">Profile and student ID card details.</p>
        </div>
        <span className="chip">{student.branch} · {student.section}</span>
      </div>

      <div className="grid lg:grid-cols-[340px_1fr] gap-6 items-start">
        <section className="glass p-5" aria-labelledby="profile-name">
          <StudentAvatar className="w-full aspect-[3/4] rounded-2xl ring-2 ring-orange-400/40" alt={`${student.name} photo`} />
          <p className="mt-5 text-xs tracking-[0.25em] text-orange-300">STUDENT</p>
          <h2 id="profile-name" className="text-2xl font-bold mt-1">{student.name}</h2>
          <p className="text-sm text-slate-400">{student.branch} · Section {student.section}</p>
          <dl className="mt-5 space-y-3 border-t border-white/10 pt-5">
            <Row k="Roll number" v={student.rollNumber} />
            {isReal(student.studentId) && <Row k="Student ID" v={student.studentId} />}
            <Row k="Branch" v={student.branch} />
            <Row k="Section" v={student.section} />
          </dl>
        </section>

        <div className="space-y-6">
          <section className="glass p-6" aria-labelledby="id-card-title">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs tracking-[0.25em] text-orange-300">ID CARD</p>
                <h2 id="id-card-title" className="text-xl font-semibold mt-1">Student identity card</h2>
              </div>
              <span className="chip">{site.year}</span>
            </div>

            <div className="relative mt-5 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-orange-500/10 via-white/[0.03] to-sky-500/10 p-4 sm:p-5">
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-sky-500/10 blur-2xl" aria-hidden="true" />
              <div className="relative flex flex-col sm:flex-row gap-5">
                <StudentAvatar className="h-48 w-36 rounded-xl ring-2 ring-orange-400/40 shrink-0" alt={`${student.name} ID card photo`} />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 text-[10px] tracking-[0.25em] text-slate-400">
                    <GraduationCap size={14} aria-hidden="true" /> MOHAN BABU UNIVERSITY
                  </p>
                  <h3 className="text-2xl font-bold mt-2">{student.name}</h3>
                  <p className="text-sm text-orange-300">{student.branch}</p>
                  <dl className="grid grid-cols-2 gap-3 mt-4">
                    <Row k="Roll number" v={student.rollNumber} />
                    {isReal(student.studentId) && <Row k="Student ID" v={student.studentId} />}
                    <Row k="Section" v={student.section} />
                    <Row k="Academic year" v={site.year} />
                  </dl>
                </div>
              </div>
              <div className="relative mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[10px] tracking-widest text-slate-500">
                <span>STUDENT ID CARD</span>
                <span>VALID · {site.year}</span>
              </div>
            </div>
          </section>

          <div className="grid sm:grid-cols-2 gap-6">
            <section className="glass p-6" aria-labelledby="faculty-title">
              <p className="text-xs tracking-[0.25em] text-orange-300">FACULTY</p>
              <h2 id="faculty-title" className="text-xl font-semibold mt-1">Faculty details</h2>
              <dl className="grid gap-4 mt-4">
                <Row k="Name" v={student.faculty.name} />
                {isReal(student.faculty.designation) && <Row k="Designation" v={student.faculty.designation} />}
              </dl>
            </section>

            <section className="glass p-6" aria-labelledby="profile-links-title">
              <p className="text-xs tracking-[0.25em] text-orange-300">SUBJECTS</p>
              <h2 id="profile-links-title" className="text-xl font-semibold mt-1">Quick links</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link to="/ds" className="btn-ghost">Data Science Lab <ArrowRight size={14} /></Link>
                <Link to="/cc" className="btn-ghost">Cloud Computing <ArrowRight size={14} /></Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </PageWrap>
  )
}
