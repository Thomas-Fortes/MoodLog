import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useStore } from '../store/useStore'
import type { Profile } from '../types'

export function useAuth() {
  const { setProfile, reset } = useStore()
  const [loading, setLoading] = useState(true)
  const [userId, setUserId] = useState<string | null>(null)

  useEffect(() => {
    console.log('[auth] init')

    // Timeout de secours — si rien ne répond en 8s on débloque
    const timeout = setTimeout(() => {
      console.warn('[auth] timeout — forçage setLoading(false)')
      setLoading(false)
    }, 8000)

    async function init() {
      try {
        console.log('[auth] getSession...')
        const { data: { session }, error } = await supabase.auth.getSession()
        console.log('[auth] getSession result:', session?.user?.id ?? 'no session', error)

        if (session?.user) {
          setUserId(session.user.id)
          await loadProfile(session.user.id)
        } else {
          setLoading(false)
        }
      } catch (e) {
        console.error('[auth] getSession threw:', e)
        setLoading(false)
      } finally {
        clearTimeout(timeout)
      }
    }

    init()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        console.log('[auth] onAuthStateChange event:', _event, session?.user?.id ?? 'no user')
        if (session?.user) {
          setUserId(session.user.id)
        } else {
          setUserId(null)
          reset()
          setLoading(false)
        }
      },
    )

    return () => {
      clearTimeout(timeout)
      subscription.unsubscribe()
    }
  }, [])

  async function loadProfile(uid: string) {
    console.log('[auth] loadProfile', uid)
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', uid)
        .single()
      console.log('[auth] profile result:', data, error)
      if (data) setProfile(data as Profile)
    } catch (e) {
      console.error('[auth] loadProfile threw:', e)
    } finally {
      setLoading(false)
    }
  }

  async function signInWithEmail(email: string, password: string) {
    return supabase.auth.signInWithPassword({ email, password })
  }

  async function signUpWithEmail(email: string, password: string, name: string) {
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) return { error }
    if (data.user) {
      await supabase.from('profiles').insert({
        id: data.user.id,
        email,
        name,
        is_private: false,
      })
    }
    return { data, error: null }
  }

  async function signInWithGoogle() {
    return supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    })
  }

  async function signOut() {
    await supabase.auth.signOut()
  }

  async function resetPassword(email: string) {
    return supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset`,
    })
  }

  return {
    userId,
    loading,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    signOut,
    resetPassword,
  }
}
