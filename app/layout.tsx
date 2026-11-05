import type React from "react"
import type { Metadata } from "next"
import { Plus_Jakarta_Sans, Newsreader, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ThemeProvider } from "@/components/theme-provider"

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  style: ["normal", "italic"],
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`scroll-smooth ${plusJakarta.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:bg-primary focus:text-primary-foreground focus:font-medium focus:rounded-sm focus:shadow-md"
          >
            Skip to main content
          </a>
          <Navigation />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
