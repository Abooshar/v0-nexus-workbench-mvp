import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, EB_Garamond, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-garamond",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Nexus Workbench - Turn Complexity into Clarity",
  description:
    "Universal explanation and monitoring engine for research, code, and hardware. Transform complex documents into interactive, understandable explanations.",
  keywords: ["AI", "document analysis", "research", "visualization", "explanation engine"],
  authors: [{ name: "Nexus Workbench" }],
  openGraph: {
    title: "Nexus Workbench - Turn Complexity into Clarity",
    description: "Transform complex documents into interactive explanations",
    type: "website",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#0A192F",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${ebGaramond.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
