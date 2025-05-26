import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Hashfi Ronaldi - Full Stack Developer",
  description:
    "Experienced full-stack developer specializing in React, Angular, Node.js, and AI integration. Currently working on Slice.id and Olchat.ai.",
  keywords: "full stack developer, react, angular, nodejs, AI, indonesia, software engineer",
  authors: [{ name: "Hashfi Ronaldi" }],
  openGraph: {
    title: "Hashfi Ronaldi - Full Stack Developer",
    description: "Experienced full-stack developer specializing in React, Angular, Node.js, and AI integration.",
    type: "website",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  )
}
