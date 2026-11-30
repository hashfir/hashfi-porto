import type React from "react"
import type { Metadata } from "next"
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ThemeProvider } from "@/components/theme-provider"

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Hashfi Ronaldi | Senior Frontend & Full Stack Engineer",
  description:
    "Frontend Engineer at Bank Mandiri building Livin' Auto and Livin' Food PWAs inside the Livin' by Mandiri super app. Full-stack engineer specializing in React, TypeScript, Angular, Next.js, and Node.js.",
  keywords: "frontend engineer, full stack developer, bank mandiri, livin by mandiri, pwa, react, angular, nextjs, indonesia",
  authors: [{ name: "Hashfi Ronaldi" }],
  openGraph: {
    title: "Hashfi Ronaldi | Senior Frontend & Full Stack Engineer",
    description:
      "Frontend Engineer at Bank Mandiri building Livin' Auto and Livin' Food PWAs inside the Livin' by Mandiri super app.",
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
      className={`scroll-smooth ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:bg-primary focus:text-primary-foreground focus:font-semibold focus:rounded-xl focus:shadow-lg"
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
