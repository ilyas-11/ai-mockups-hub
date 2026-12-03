/** Shared UI metadata for project status labels and dropdowns. Project records live in Supabase. */
export const statuses = ['Ready for Demo', 'In Progress', 'Archived']

export const statusClass = (status) => ({ 'Ready for Demo': 'ready', 'In Progress': 'progress', Archived: 'archived' }[status] || 'progress')

export const uniqueValues = (items, key) => [...new Set(items.flatMap((item) => Array.isArray(item[key]) ? item[key] : [item[key]]).filter(Boolean))].sort()
