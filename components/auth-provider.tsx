"use client"

import type React from "react"
import { createContext, useState, useEffect, useContext } from "react"

// Define the User type
type User = {
  id: string
  name: string
  email: string
  avatar?: string
  role: "user" | "admin"
  createdAt: Date
}

// Define the AuthContext type
type AuthContextType = {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

// Create the AuthContext
const AuthContext = createContext<AuthContextType | undefined>(undefined)

/**
 * AuthProvider - Manages authentication state across the application
 *
 * Features:
 * - User authentication state management
 * - Login, register, and logout functionality
 * - Persists user session in localStorage
 * - Loading state for authentication operations
 *
 * @param children - React children components
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)

  // Check for existing session on mount
  useEffect(() => {
    // Simulate checking for an existing session
    const checkSession = async () => {
      try {
        // In a real app, this would be an API call to validate the session
        const storedUser = localStorage.getItem("tex-user")

        if (storedUser) {
          setUser(JSON.parse(storedUser))
        }
      } catch (error) {
        console.error("Failed to restore session:", error)
      } finally {
        setIsLoading(false)
      }
    }

    checkSession()
  }, [])

  /**
   * Login function - Authenticates a user
   *
   * In a real application, this would make an API call to authenticate
   * the user and receive a token or session cookie.
   */
  const login = async (email: string, password: string) => {
    setIsLoading(true)

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Mock successful login
      const mockUser: User = {
        id: "user-1",
        name: "Demo User",
        email,
        role: "user",
        createdAt: new Date(),
      }

      // Store user in state and localStorage
      setUser(mockUser)
      localStorage.setItem("tex-user", JSON.stringify(mockUser))
    } catch (error) {
      console.error("Login failed:", error)
      throw new Error("Login failed. Please check your credentials.")
    } finally {
      setIsLoading(false)
    }
  }

  /**
   * Register function - Creates a new user account
   *
   * In a real application, this would make an API call to create
   * a new user in the database.
   */
  const register = async (name: string, email: string, password: string) => {
    setIsLoading(true)

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Mock successful registration
      const mockUser: User = {
        id: `user-${Date.now()}`,
        name,
        email,
        role: "user",
        createdAt: new Date(),
      }

      // Store user in state and localStorage
      setUser(mockUser)
      localStorage.setItem("tex-user", JSON.stringify(mockUser))
    } catch (error) {
      console.error("Registration failed:", error)
      throw new Error("Registration failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  /**
   * Logout function - Clears user session
   *
   * In a real application, this would also invalidate the session
   * on the server side.
   */
  const logout = async () => {
    setIsLoading(true)

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Clear user from state and localStorage
      setUser(null)
      localStorage.removeItem("tex-user")
    } catch (error) {
      console.error("Logout failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // Computed property for authentication status
  const isAuthenticated = !!user

  // Context value
  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated,
    login,
    register,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

/**
 * useAuth - Custom hook to access authentication context
 *
 * This hook provides a convenient way to access the authentication
 * state and functions from any component in the application.
 *
 * @returns AuthContextType - The authentication context
 * @throws Error if used outside of AuthProvider
 */
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)

  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }

  return context
}
