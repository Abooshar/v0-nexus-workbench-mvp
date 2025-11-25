"use client"

import { useState } from "react"
import { Navbar } from "./landing/navbar"
import { HeroSection } from "./landing/hero-section"
import { TrustSection } from "./landing/trust-section"
import { HowItWorksSection } from "./landing/how-it-works-section"
import { PricingSection } from "./landing/pricing-section"
import { FaqSection } from "./landing/faq-section"
import { Footer } from "./landing/footer"
import { AuthModal } from "./landing/auth-modal"

interface LandingPageProps {
  onLogin: (user: any) => void
}

export function LandingPage({ onLogin }: LandingPageProps) {
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "register">("login")

  const openAuth = (mode: "login" | "register") => {
    setAuthMode(mode)
    setShowAuthModal(true)
  }

  return (
    <div className="min-h-screen nexus-gradient-bg relative overflow-hidden">
      {/* Particle overlay for ambient effect */}
      <div className="particles-overlay">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <Navbar onOpenAuth={openAuth} />

      <main>
        <HeroSection onTryDemo={() => openAuth("register")} />
        <TrustSection />
        <HowItWorksSection />
        <PricingSection onSelectPlan={() => openAuth("register")} />
        <FaqSection />
      </main>

      <Footer onOpenAuth={openAuth} />

      {showAuthModal && (
        <AuthModal
          mode={authMode}
          onClose={() => setShowAuthModal(false)}
          onSuccess={onLogin}
          onSwitchMode={(mode) => setAuthMode(mode)}
        />
      )}
    </div>
  )
}
