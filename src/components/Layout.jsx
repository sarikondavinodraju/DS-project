import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Bell, ChevronDown, Github, Linkedin, Menu, Moon, Search, Sun, X } from 'lucide-react'
import Background3D from './Background3D'
import SearchBar from './SearchBar'
import Preloader from './Preloader'
import StudentAvatar from './StudentAvatar'
import student from '../data/student'
import { footerPages, mainNav, site, subjectMenu } from '../data/site'
import { applyPageMeta } from '../utils/meta'

const baseLink = 'inline-flex items-center gap-1 px-2 xl:px-3 py-2 rounded-lg text-xs xl:text-sm font-medium transition'
const linkCls = ({ isActive }) => `${baseLink} ${isActive ? 'bg-white/10 text-orange-300' : 'text-slate-300 hover:text-white hover:bg-white/5'}`
const panelLink = ({ isActive }) => `flex items-start gap-3 rounded-xl px-3 py-2 transition ${isActive ? 'bg-white/10 text-orange-300' : 'text-slate-300 hover:bg-white/5'}`
const subLink = ({ isActive }) => `block rounded-lg px-3 py-1.5 text-xs transition ${isActive ? 'bg-white/5 text-orange-300' : 'text-slate-400 hover:text-white hover:bg-white/5'}`
const mobileSub = ({ isActive }) => `block rounded-lg px-3 py-1.5 text-xs transition ${isActive ? 'bg-white/5 text-orange-300' : 'text-slate-400 hover:text-white hover:bg-white/5'}`

const dsRoots = ['/ds', '/modules', '/experiments', '/tools', '/materials']
const isDsPath = (pathname) => dsRoots.some((p) => pathname === p || pathname.startsWith(`${p}/`))

export default function Layout() {
  const { pathname } = useLocation()
  const [light, setLight] = useState(() => localStorage.getItem('mbu-theme') === 'light')
  const [menu, setMenu] = useState(false)
  const [find, setFind] = useState(false)
  const [bell, setBell] = useState(false)
  const [subjects, setSubjects] = useState(false)
  const subjectsRef = useRef(null)

  useEffect(() => {
    document.documentElement.classList.toggle('light', light)
    localStorage.setItem('mbu-theme', light ? 'light' : 'dark')
  }, [light])

  useEffect(() => { applyPageMeta(pathname) }, [pathname])

  useEffect(() => {
    setMenu(false)
    setSubjects(false)
    setBell(false)
  }, [pathname])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setFind(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!find) return
    const onEsc = (e) => { if (e.key === 'Escape') setFind(false) }
    document.addEventListener('keydown', onEsc)
    return () => document.removeEventListener('keydown', onEsc)
  }, [find])

  useEffect(() => {
    if (!subjects) return
    const onDown = (e) => {
      if (subjectsRef.current && !subjectsRef.current.contains(e.target)) setSubjects(false)
    }
    const onEsc = (e) => { if (e.key === 'Escape') setSubjects(false) }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onEsc)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onEsc)
    }
  }, [subjects])

  const closeMenu = () => setMenu(false)

  return (
    <div className="min-h-screen flex flex-col">
      <Preloader />
      <Background3D />
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#060a1a]/70 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-4">
          <Link to="/" className="flex items-center gap-3 shrink-0" aria-label={`${site.name} home`}>
            <span className="h-10 w-10 rounded-xl bg-gradient-to-br from-orange-500 to-sky-600 grid place-items-center text-xs font-extrabold tracking-wider" aria-hidden="true">{site.mark}</span>
            <span className="leading-tight hidden sm:block">
              <span className="block text-[11px] tracking-[0.2em] text-slate-400">{site.name}</span>
              <span className="block text-sm font-semibold">{site.sub}</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5 ml-auto" aria-label="Main">
            {mainNav.map((item) => item.subjects ? (
              <div key="subjects" ref={subjectsRef} className="relative">
                <button
                  type="button"
                  onClick={() => setSubjects(!subjects)}
                  aria-expanded={subjects}
                  aria-haspopup="true"
                  className={`${baseLink} ${isDsPath(pathname) ? 'bg-white/10 text-orange-300' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}
                >
                  SUBJECTS
                  <ChevronDown size={14} className={`transition-transform ${subjects ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {subjects && (
                    <motion.div
                      key="subject-panel"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 mt-2 w-72 glass !bg-[#0b1226]/95 p-2"
                    >
                      {subjectMenu.map((subject) => (
                        <div key={subject.code}>
                          <NavLink to={subject.to} end={subject.code === 'CC'} onClick={() => setSubjects(false)} className={panelLink}>
                            <span className="text-[10px] tracking-widest text-orange-300 mt-0.5 w-5 shrink-0">{subject.code}</span>
                            <span className="min-w-0">
                              <span className="block text-sm font-medium">{subject.name}</span>
                              <span className="block text-xs text-slate-400">{subject.sub}</span>
                            </span>
                          </NavLink>
                          {subject.children && (
                            <div className="mt-1 ml-8 space-y-0.5 border-l border-white/10 pl-2">
                              {subject.children.map((child) => (
                                <NavLink key={child.to} to={child.to} onClick={() => setSubjects(false)} className={subLink}>{child.label}</NavLink>
                              ))}
                            </div>
                          )}
                          {subject.code === 'CC' && <div className="my-2 border-t border-white/10" />}
                        </div>
                      ))}
                    </motion.div>
                  )}
              </div>
            ) : (
              <NavLink key={item.to} to={item.to} end={item.end} className={linkCls}>{item.label}</NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1 ml-auto lg:ml-2">
            <button className="btn-ghost !px-2.5 !py-2" onClick={() => setFind(true)} aria-label="Search (Ctrl K)">
              <Search size={18} />
              <kbd className="hidden xl:inline text-[10px] tracking-widest text-slate-400">Ctrl K</kbd>
            </button>
            <button className="btn-ghost !p-2" onClick={() => setLight(!light)} aria-label="Toggle theme">{light ? <Moon size={18} /> : <Sun size={18} />}</button>
            <div className="relative">
              <button className="btn-ghost !p-2" onClick={() => setBell(!bell)} aria-label="Notifications"><Bell size={18} /></button>
              {bell && <div className="absolute right-0 mt-2 w-56 glass !bg-[#0b1226] p-3 text-sm text-slate-300">No new notifications.</div>}
            </div>
            <Link to="/profile" className="h-9 w-9 rounded-full overflow-hidden ring-1 ring-orange-400/40 shrink-0" aria-label={`${student.name} profile`} title="Profile">
              <StudentAvatar className="h-full w-full" alt="Profile" />
            </Link>
            <button className="btn-ghost !p-2 lg:hidden" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>{menu ? <X size={18} /> : <Menu size={18} />}</button>
          </div>
        </div>

        {menu && (
            <motion.nav key="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="lg:hidden overflow-y-auto max-h-[calc(100vh-4rem)] px-4 pb-3 flex flex-col gap-0.5" aria-label="Mobile">
              {mainNav.map((item) => item.subjects ? (
                <div key="subjects" className="pt-1">
                  <p className="px-3 py-2 text-xs font-medium tracking-widest text-slate-400">SUBJECTS</p>
                  <div className="pl-3 pb-1 space-y-0.5">
                    {subjectMenu.map((subject) => (
                      <div key={subject.code}>
                        <NavLink to={subject.to} end={subject.code === 'CC'} onClick={closeMenu} className={mobileSub}>{subject.code === 'DS' ? 'DS — Overview' : `${subject.code} — ${subject.name}`}</NavLink>
                        {subject.children && subject.children.map((child) => (
                          <NavLink key={child.to} to={child.to} onClick={closeMenu} className={mobileSub}>DS — {child.label}</NavLink>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink key={item.to} to={item.to} end={item.end} onClick={closeMenu} className={linkCls}>{item.label}</NavLink>
              ))}
            </motion.nav>
          )}
      </header>

        {find && (
          <motion.div key="search-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm p-4 pt-24" onClick={() => setFind(false)} role="dialog" aria-label="Search">
            <div className="max-w-2xl mx-auto" onClick={(e) => e.stopPropagation()}><SearchBar autoFocus large palette onDone={() => setFind(false)} /></div>
          </motion.div>
        )}

      <main className="flex-1"><Outlet /></main>

      <footer className="border-t border-white/10 bg-black/20 backdrop-blur-xl mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid gap-8 md:grid-cols-[1.1fr_2fr_auto] text-sm">
          <div>
            <Link to="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
              <span className="h-9 w-9 rounded-xl bg-gradient-to-br from-orange-500 to-sky-600 grid place-items-center text-[10px] font-extrabold tracking-wider" aria-hidden="true">{site.mark}</span>
              <span className="leading-tight">
                <span className="block font-semibold tracking-wide">{site.name}</span>
                <span className="block text-xs text-slate-400">{site.sub}</span>
              </span>
            </Link>
            <p className="text-slate-400 mt-3 max-w-xs">{site.footer}</p>
          </div>
          <nav aria-label="Footer pages">
            <p className="text-xs tracking-[0.2em] text-slate-500 mb-3">PAGES</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2 text-slate-300">
              {footerPages.map(([to, label]) => <Link key={label} to={to} className="hover:text-orange-300">{label}</Link>)}
            </div>
          </nav>
          <div className="flex gap-3 md:justify-end md:items-start">
            <a href={student.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="btn-ghost !p-2"><Github size={18} /></a>
            <a href={student.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="btn-ghost !p-2"><Linkedin size={18} /></a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-6">
          <p className="text-xs text-slate-500">© {site.year} {student.name} · {site.name}</p>
        </div>
      </footer>
    </div>
  )
}
