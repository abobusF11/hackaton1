import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
    id: string
    firstName: string
    lastName: string
    email: string
    role: 'STUDENT' | 'TEACHER'
    group: string
    year: string
}

interface AuthState {
    user: User | null
    isLoading: boolean
    login: (email: string, password: string) => Promise<boolean>
    logout: () => void
    checkAuth: () => Promise<void>
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            isLoading: true,

            login: async (email: string, password: string): Promise<boolean> => {
                try {
                    const response = await fetch('/api/auth/login', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ email, password }),
                    })

                    if (response.ok) {
                        const data = await response.json()
                        set({ user: data.user })
                        return true
                    }
                    return false
                } catch (error) {
                    console.error('Login failed:', error)
                    return false
                }
            },

            logout: async () => {
                try {
                    await fetch('/api/auth/logout', { method: 'POST' })
                } catch (error) {
                    console.error('Logout failed:', error)
                } finally {
                    set({ user: null })
                }
            },

            checkAuth: async () => {
                try {
                    const response = await fetch('/api/auth/me')
                    if (response.ok) {
                        const data = await response.json()
                        set({ user: data.user, isLoading: false })
                    } else {
                        set({ user: null, isLoading: false })
                    }
                } catch (error) {
                    console.error('Auth check failed:', error)
                    set({ user: null, isLoading: false })
                }
            },
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({ user: state.user }),
        }
    )
)