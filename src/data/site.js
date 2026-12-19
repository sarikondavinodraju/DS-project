import student from './student'

// Site brand. The student photo is used as the brand mark in the header.
export const site = {
  mark: 'DL',
  name: 'DIGITAL LIBRARY',
  sub: 'COURSEWORK & EXPERIMENTS',
  footer: 'Digital library — coursework and experiments.',
  student: student.name,
  year: 2026
}

export const mainNav = [
  { label: 'HOME', to: '/', end: true },
  { label: 'CC', to: '/cc' },
  { label: 'SUBJECTS', subjects: true },
  { label: 'HACKATHON', to: '/hackathon' },
  { label: 'PROJECTS', to: '/projects' },
  { label: 'SKILLS', to: '/skills' },
  { label: 'CAREER', to: '/career' }
]

export const subjectMenu = [
  { code: 'CC', name: 'Cloud Computing', sub: 'Course handout', to: '/cc' },
  {
    code: 'DS',
    name: 'Data Science Lab',
    sub: 'Modules, experiments and toolkit',
    to: '/ds',
    children: [
      { label: 'Experiments', to: '/experiments' },
      { label: 'Modules', to: '/modules' },
      { label: 'Tools', to: '/tools' }
    ]
  }
]

export const footerPages = [
  ['/', 'Home'],
  ['/profile', 'Profile'],
  ['/cc', 'CC'],
  ['/experiments', 'DS — Experiments'],
  ['/modules', 'DS — Modules'],
  ['/tools', 'DS — Tools'],
  ['/hackathon', 'Hackathon'],
  ['/projects', 'Projects'],
  ['/skills', 'Skills'],
  ['/career', 'Career']
]

// Static entries for the command palette. `quick` items are shown when the
// input is empty; everything else is still searchable by typing.
export const searchPages = [
  { type: 'PAGE', title: 'Home', sub: 'Digital library', to: '/', text: 'digital library home landing page', quick: true },
  { type: 'PAGE', title: 'Profile', sub: 'Student ID card', to: '/profile', text: 'profile student id card roll number branch section', quick: true },
  { type: 'PAGE', title: 'CC', sub: 'Cloud Computing', to: '/cc', text: 'cloud computing course handout', quick: true },
  { type: 'PAGE', title: 'Hackathon', sub: 'Event notes', to: '/hackathon', text: 'hackathon event notes submissions', quick: true },
  { type: 'PAGE', title: 'Projects', sub: 'Course projects', to: '/projects', text: 'course projects write ups', quick: true },
  { type: 'PAGE', title: 'Skills', sub: 'Technologies practised', to: '/skills', text: 'skills technologies practised', quick: true },
  { type: 'PAGE', title: 'Career', sub: 'Career preparation', to: '/career', text: 'career internships preparation', quick: true },
  { type: 'SUBJECT', title: 'CC — Cloud Computing', sub: 'Course handout', to: '/cc', text: 'cloud computing subject', quick: true },
  { type: 'SUBJECT', title: 'DS — Data Science Lab', sub: 'Data Science Lab', to: '/ds', text: 'data science lab subject', quick: true },
  { type: 'DS LAB', title: 'DS Overview', sub: 'Data Science Lab home', to: '/ds', text: 'data science overview hub', quick: true },
  { type: 'DS LAB', title: 'Experiments', sub: 'Guided practicals', to: '/experiments', text: 'data science experiments practicals', quick: true },
  { type: 'DS LAB', title: 'Modules', sub: 'Five course modules', to: '/modules', text: 'data science modules', quick: true },
  { type: 'DS LAB', title: 'Tools', sub: 'Toolkit documentation', to: '/tools', text: 'data science tools toolkit', quick: true }
]
