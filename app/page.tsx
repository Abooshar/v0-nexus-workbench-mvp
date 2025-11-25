"use client"

import { useState, useEffect } from "react"
import { LandingPage } from "@/components/landing-page"
import { AppShell } from "@/components/app-shell"

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const [showApp, setShowApp] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("token")
    const storedUser = localStorage.getItem("user")

    if (token && storedUser) {
      try {
        setUser(JSON.parse(storedUser))
        setShowApp(true)
      } catch {
        localStorage.removeItem("token")
        localStorage.removeItem("user")
      }
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    setUser(null)
    setShowApp(false)
  }

  const handleLogin = (userData: any) => {
    setUser(userData)
    setShowApp(true)
  }

  if (showApp && user) {
    return <AppShell user={user} onLogout={handleLogout} />
  }

  return <LandingPage onLogin={handleLogin} />
}
