"use client"

import { useState, useEffect } from "react"
import { AuthForms } from "@/components/auth-forms"
import { AppShell } from "@/components/app-shell"

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const token = localStorage.getItem("token")
    const storedUser = localStorage.getItem("user")

    if (token && storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch {
        localStorage.removeItem("token")
        localStorage.removeItem("user")
      }
    }
    setLoading(false)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    setUser(null)
  }

  if (loading) {
    return (
      <main className="nexus-background min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </main>
    )
  }

  if (!user) {
    return (
      <main className="nexus-background min-h-screen">
        <AuthForms onSuccess={setUser} />
      </main>
    )
  }

  return <AppShell user={user} onLogout={handleLogout} />
}
