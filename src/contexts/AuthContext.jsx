import { useCallback, useEffect, useMemo, useState } from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import { AuthContext } from './auth-context'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [role, setRole] = useState('viewer')
  const [authLoading, setAuthLoading] = useState(Boolean(isSupabaseConfigured))

  const loadRole = useCallback(async (currentUser) => {
    if (!currentUser || !supabase) { setRole('viewer'); return }
    const { data, error } = await supabase.from('profiles').select('role').eq('id', currentUser.id).maybeSingle()
    setRole(!error && ['viewer', 'editor', 'admin'].includes(data?.role) ? data.role : 'viewer')
  }, [])

  useEffect(() => {
    if (!supabase) return undefined
    let active = true
    supabase.auth.getSession().then(async ({ data }) => {
      if (!active) return
      const currentUser = data.session?.user || null
      setUser(currentUser)
      await loadRole(currentUser)
      if (active) setAuthLoading(false)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user || null
      setUser(currentUser)
      setRole('viewer')
      window.setTimeout(() => { if (active) loadRole(currentUser) }, 0)
    })
    return () => { active = false; listener.subscription.unsubscribe() }
  }, [loadRole])

  const signIn = async (email, password) => {
    if (!supabase) throw new Error('Supabase is not configured.')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
  }
  const signOut = async () => { if (supabase) { const { error } = await supabase.auth.signOut(); if (error) throw error } }
  const value = useMemo(() => ({ user, role, authLoading, signIn, signOut, refreshRole: () => loadRole(user) }), [user, role, authLoading, loadRole])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

