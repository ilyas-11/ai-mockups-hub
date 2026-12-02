/** Starter catalog for the AI Mockups Hub. Keep entries lightweight and link to hosted models. */
export const statuses = ['Ready for Demo', 'In Progress', 'Archived']

export const initialMockups = [
 
  {
  id: 'project-name',
  title: 'Project Name',
  category: 'AI experiment',
  summary: 'A short project summary.',
  description: 'What the project does.',
  goal: 'The problem it addresses.',
  status: 'In Progress',
  version: 'v0.1.0',
  supervisor: 'Supervisor Name',
  contributors: ['Team Member'],
  tools: ['React', 'Python'],
  updated: '2026-12-02',
  diagram: '',
  image: '/screenshots/madara.jpg',
  modelNotes: '',
  datasetNotes: '',
  links: { repo: '', demo: '', docs: '', modelCard: '' },
  accent: 'blue',
  visual: 'atlas',
},
 {
  id: 'project-name',
  title: 'Project Name',
  category: 'AI experiment',
  summary: 'A short project summary.',
  description: 'What the project does.',
  goal: 'The problem it addresses.',
  status: 'In Progress',
  version: 'v0.1.0',
  supervisor: 'Supervisor Name',
  contributors: ['Team Member'],
  tools: ['React', 'Python'],
  updated: '2026-12-02',
  diagram: '',
  image: '/screenshots/madara.jpg',
  modelNotes: '',
  datasetNotes: '',
  links: { repo: '', demo: '', docs: '', modelCard: '' },
  accent: 'blue',
  visual: 'atlas',
},
  

]

export const statusClass = (status) => ({ 'Ready for Demo': 'ready', 'In Progress': 'progress', Archived: 'archived' }[status] || 'progress')
export const uniqueValues = (items, key) => [...new Set(items.flatMap((item) => Array.isArray(item[key]) ? item[key] : [item[key]]).filter(Boolean))].sort()
