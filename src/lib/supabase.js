import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()
let client = null
let configMessage = ''

if (!supabaseUrl || !supabaseAnonKey) {
  configMessage = 'Supabase is not configured. Copy .env.example to .env.local, add your Supabase Project URL and anon key, then restart the Vite server.'
} else {
  try {
    client = createClient(supabaseUrl, supabaseAnonKey)
  } catch {
    configMessage = 'Supabase settings are invalid. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local.'
  }
}

export const supabase = client
export const isSupabaseConfigured = Boolean(supabase)
export const supabaseConfigMessage = configMessage

function requireClient() {
  if (!supabase) throw new Error(supabaseConfigMessage)
  return supabase
}

function todayLocal() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export async function listProjects() {
  const client = requireClient()
  const { data, error } = await client.from('projects').select('*').order('updated', { ascending: false })
  if (error) throw error
  return data || []
}

export async function upsertProject(project) {
  const client = requireClient()
  const { data, error } = await client.from('projects').upsert({ ...project, updated: todayLocal() }).select('*').single()
  if (error) throw error
  return data
}

export async function deleteProject(id) {
  const client = requireClient()
  const { error } = await client.from('projects').delete().eq('id', id)
  if (error) throw error
}

export async function uploadProjectImage(file, projectId) {
  const client = requireClient()
  const safeName = file.name.normalize('NFKD').replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^-+|-+$/g, '') || 'project-image'
  const path = `${projectId}/${Date.now()}-${safeName}`
  const { data, error } = await client.storage.from('project-images').upload(path, file, {
    cacheControl: '3600',
    contentType: file.type,
    upsert: false,
  })
  if (error) throw error
  const { data: publicData } = client.storage.from('project-images').getPublicUrl(data.path)
  return { image: publicData.publicUrl, imageName: file.name }
}
