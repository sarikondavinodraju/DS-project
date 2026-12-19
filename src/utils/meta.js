import { site } from '../data/site'
import tools from '../data/tools'

const record = `Digital Library · ${site.student}`
const dsLab = `DS Lab · ${site.student}`

// Preloader word for the current route.
export function pageMark(pathname) {
  if (pathname === '/') return site.mark
  if (pathname === '/profile') return 'PROFILE'
  if (pathname === '/ds') return 'DS'
  if (pathname === '/cc') return 'CC'
  if (pathname === '/hackathon') return 'HACKATHON'
  if (pathname === '/projects') return 'PROJECTS'
  if (pathname === '/skills') return 'SKILLS'
  if (pathname === '/career') return 'CAREER'
  if (pathname === '/experiments') return 'EXPERIMENTS'
  if (/^\/experiments\/[^/]+/.test(pathname)) {
    const id = pathname.split('/')[2]
    return `EXP-${id.toUpperCase()}`
  }
  if (pathname === '/modules' || /^\/modules\/[^/]+/.test(pathname)) return 'MODULES'
  if (pathname === '/tools' || /^\/tools\/[^/]+/.test(pathname)) return 'TOOLKIT'
  if (/^\/materials\/[^/]+/.test(pathname)) return 'MATERIAL'
  return '404'
}

// Per-route document title and meta description.
export function pageMeta(pathname) {
  const fixed = {
    '/': {
      title: `Home — ${record}`,
      description: `Coursework, experiments and notes for ${site.student}, organised by subject.`
    },
    '/profile': {
      title: `Profile — ${record}`,
      description: `Student profile and ID card details for ${site.student}.`
    },
    '/ds': {
      title: `DS Lab — ${record}`,
      description: 'Data Science Lab modules, experiments, tools and study materials.'
    },
    '/cc': {
      title: `CC — ${record}`,
      description: 'Cloud Computing course handout with modules, periods and topics.'
    },
    '/hackathon': {
      title: `Hackathon — ${record}`,
      description: 'Hackathon notes and submissions.'
    },
    '/projects': {
      title: `Projects — ${record}`,
      description: 'Course projects and write-ups.'
    },
    '/skills': {
      title: `Skills — ${record}`,
      description: 'Technologies and skills practised during the course.'
    },
    '/career': {
      title: `Career — ${record}`,
      description: 'Internships and career preparation notes.'
    },
    '/modules': {
      title: `Modules — ${dsLab}`,
      description: 'Data Science Lab modules and study materials.'
    },
    '/experiments': {
      title: `Experiments — ${dsLab}`,
      description: 'Guided Data Science experiments with code, output and a sandbox.'
    },
    '/tools': {
      title: `Tools — ${dsLab}`,
      description: 'Data Science toolkit documentation and examples.'
    }
  }
  if (fixed[pathname]) return fixed[pathname]

  const exp = pathname.match(/^\/experiments\/([^/]+)/)
  if (exp) {
    return {
      title: `Experiment ${exp[1]} — ${dsLab}`,
      description: 'Data Science experiment overview, guided stages and practical code.'
    }
  }
  const mod = pathname.match(/^\/modules\/([^/]+)/)
  if (mod) {
    return {
      title: `Module ${mod[1]} — ${dsLab}`,
      description: 'Data Science module objectives, topics, experiments and materials.'
    }
  }
  const tool = pathname.match(/^\/tools\/([^/]+)/)
  if (tool) {
    const found = tools.find((t) => t.id === tool[1])
    return {
      title: `${found ? found.name : tool[1]} — ${dsLab}`,
      description: 'Tool documentation, installation and usage examples.'
    }
  }
  if (/^\/materials\/[^/]+/.test(pathname)) {
    return {
      title: `Material — ${dsLab}`,
      description: 'Data Science study material viewer.'
    }
  }
  return {
    title: `Page not found — ${record}`,
    description: 'The page you are looking for does not exist or was moved.'
  }
}

export function applyPageMeta(pathname) {
  const { title, description } = pageMeta(pathname)
  document.title = title
  let meta = document.querySelector('meta[name="description"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute('name', 'description')
    document.head.appendChild(meta)
  }
  meta.setAttribute('content', description)
}
