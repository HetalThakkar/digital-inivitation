"use client"
import React, { createContext, useContext, useState, useEffect } from 'react'
import toast from 'react-hot-toast'

interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

interface AuthContextType {
  user: User | null
  isLoggedIn: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string) => Promise<boolean>
  logout: () => void
  socialLogin: (provider: string) => Promise<void>
  forgotPassword: (email: string) => Promise<boolean>
  resetPassword: (newPassword: string, token?: string) => Promise<boolean>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // Check localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      const userData = JSON.parse(savedUser)
      setUser(userData)
      setIsLoggedIn(true)
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Simulate API call
    setIsLoading(true)
    
    // Mock delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock user data (any email/password works)
    const userData: User = {
      id: '1',
      name: email.split('@')[0], // Use email prefix as name
      email: email,
      avatar: undefined
    }
    
    // Save to localStorage
    localStorage.setItem('user', JSON.stringify(userData))
    
    setUser(userData)
    setIsLoggedIn(true)
    setIsLoading(false)
    
    toast.success('Welcome back!')
    return true
  }

  const register = async (email: string, password: string) => {
    // Simulate API call
    setIsLoading(true)
    
    // Mock delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock user data
    const userData: User = {
      id: Date.now().toString(),
      name: email.split('@')[0],
      email: email,
      avatar: undefined
    }
    
    // Save to localStorage
    localStorage.setItem('user', JSON.stringify(userData))
    
    setUser(userData)
    setIsLoggedIn(true)
    setIsLoading(false)
    
    toast.success('Account created successfully!')
    return true
  }

  const logout = () => {
    localStorage.removeItem('user')
    setUser(null)
    setIsLoggedIn(false)
    toast.success('Logged out successfully')
  }

  const socialLogin = async (provider: string) => {
    toast.loading(`Connecting to ${provider}...`, { duration: 2000 })
    
    // After 2 seconds show "coming soon"
    setTimeout(() => {
      toast.error(`${provider} login coming soon!`)
    }, 2000)
  }

  const forgotPassword = async (email: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Mock success - in real app, this would send an email
    toast.success(`Password reset link sent to ${email}`)
    
    console.log(`Password reset requested for: ${email}`)
    
    return true
  }

  const resetPassword = async (newPassword: string, token?: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Mock success - in real app, this would validate token and update password
    console.log(`Password reset with token: ${token}, new password length: ${newPassword.length}`)
    
    toast.success('Password has been reset successfully!')
    
    return true
  }

  return (
    <AuthContext.Provider value={{
      user,
      isLoggedIn,
      isLoading,
      login,
      register,
      logout,
      socialLogin,
      forgotPassword,
      resetPassword
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}