import React, { createContext, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthApi } from '../api/auth'
import { apiClient } from '../api/client'

const AuthContext = createContext(null)

const storageKey = 'library_auth'

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const raw = localStorage.getItem(storageKey)
    if (raw) {
      try {
        const parsed = JSON.parse(raw)
        setUser(parsed.user)
        setToken(parsed.token)
      } catch {
        localStorage.removeItem(storageKey)
      }
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    if (token) {
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`
    } else {
      delete apiClient.defaults.headers.common['Authorization']
    }
  }, [token])

  const login = async (email, password) => {
    const data = await AuthApi.login({ email, password })
    const auth = {
      user: {
        id: data.id,
        name: data.name,
        role: data.role,
        email: data.email,
      },
      token: data.token,
    }
    setUser(auth.user)
    setToken(auth.token)
    localStorage.setItem(storageKey, JSON.stringify(auth))
    navigate('/dashboard')
  }

  const register = async (payload) => {
    const data =
      payload.role === 'MEMBER'
        ? await AuthApi.registerMember(payload)
        : await AuthApi.registerStaff(payload)
    const auth = {
      user: {
        id: data.id,
        name: data.name,
        role: data.role,
        email: data.email,
      },
      token: data.token,
    }
    setUser(auth.user)
    setToken(auth.token)
    localStorage.setItem(storageKey, JSON.stringify(auth))
    navigate('/dashboard')
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem(storageKey)
    navigate('/login')
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
