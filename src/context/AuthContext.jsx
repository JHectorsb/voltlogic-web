import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('voltlogic-session')) } catch { return null }
  })

  useEffect(() => {
    if (user) localStorage.setItem('voltlogic-session', JSON.stringify(user))
    else localStorage.removeItem('voltlogic-session')
  }, [user])

  // Sesión de demostración. La autenticación real se implementará mediante la API.
  const login = (email) => setUser({ name: email.split('@')[0], email, role: 'usuario' })
  const continueAsGuest = () => setUser({ name: 'Invitado', email: null, role: 'invitado' })
  const logout = () => setUser(null)

  return <AuthContext.Provider value={{ user, login, continueAsGuest, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth debe utilizarse dentro de AuthProvider')
  return context
}