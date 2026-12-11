import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('voltlogic-session'))
    } catch {
      return null
    }
  })

  const [token, setToken] = useState(() => localStorage.getItem('voltlogic-token') || null)

  useEffect(() => {
    if (user) localStorage.setItem('voltlogic-session', JSON.stringify(user))
    else localStorage.removeItem('voltlogic-session')
  }, [user])

  useEffect(() => {
    if (token) localStorage.setItem('voltlogic-token', token)
    else localStorage.removeItem('voltlogic-token')
  }, [token])

  async function login(correo, password) {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ correo, password })
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.message || 'Error al iniciar sesión')

    setToken(data.token)
    setUser(data.usuario)
    return data.usuario
  }

  async function register(nombre, correo, password) {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, correo, password })
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.message || 'Error al crear la cuenta')

    setToken(data.token)
    setUser(data.usuario)
    return data.usuario
  }

  function continueAsGuest() {
    setToken(null)
    setUser({ nombre: 'Invitado', correo: null, rol: 'invitado' })
  }

  function logout() {
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, login, register, continueAsGuest, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth debe utilizarse dentro de AuthProvider')
  return context
}