import { create } from 'zustand'
import Cookies from 'js-cookie'
import { mockUsers, generateMockToken } from './mock-data'

interface User {
  id: number
  email: string
  name: string
  role: 'ADMIN' | 'CUSTOMER'
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
  setUser: (user: User | null) => void
  setToken: (token: string | null) => void
  checkAuth: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  login: async (email: string, password: string) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const user = mockUsers.find((u) => u.email === email && u.password === password)
    if (!user) {
      throw new Error('Invalid email or password')
    }

    const token = generateMockToken(user.id)
    const { password: _, ...userWithoutPassword } = user

    Cookies.set('auth_token', token, { expires: 7 })
    set({ token, user: userWithoutPassword, isAuthenticated: true })
  },

  register: async (email: string, password: string, name: string) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Check if email already exists
    if (mockUsers.some((u) => u.email === email)) {
      throw new Error('Email already registered')
    }

    // Create new user (in demo, just simulate)
    const newUser = {
      id: Math.max(...mockUsers.map((u) => u.id)) + 1,
      email,
      password,
      name,
      role: 'CUSTOMER' as const,
    }

    const token = generateMockToken(newUser.id)
    const { password: _, ...userWithoutPassword } = newUser

    Cookies.set('auth_token', token, { expires: 7 })
    set({ token, user: userWithoutPassword, isAuthenticated: true })
  },

  logout: () => {
    Cookies.remove('auth_token')
    set({ token: null, user: null, isAuthenticated: false })
  },

  setUser: (user) => {
    set({ user })
  },

  setToken: (token) => {
    set({ token })
  },

  checkAuth: () => {
    const token = Cookies.get('auth_token')
    if (token) {
      set({ token, isAuthenticated: true })
    }
  },
}))
