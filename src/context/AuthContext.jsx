
import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    async function loadUser() {
      const { data } = await supabase.auth.getSession()

      if (mounted) {
        setUser(data.session?.user ?? null)
        setLoading(false)
      }
    }

    loadUser()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  async function register(name, email, password) {
    return await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
      },
    })
  }

  async function login(email, password) {
    return await supabase.auth.signInWithPassword({
      email,
      password,
    })
  }

  async function logout() {
    return await supabase.auth.signOut()
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
