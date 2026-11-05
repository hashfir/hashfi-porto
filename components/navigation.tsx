"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { Menu, X, Sun, Moon } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false)
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen])

  const navItems = [
    { index: "01", href: "#about", label: "About" },
    { index: "02", href: "#experience", label: "Experience" },
    { index: "03", href: "#projects", label: "Projects" },
    { index: "04", href: "#skills", label: "Skills" },
    { index: "05", href: "#contact", label: "Contact" },
  ]

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  return (
    <header
      className={`sticky top-0 w-full z-50 border-b border-rule transition-colors duration-150 ${
        isScrolled ? "bg-background" : "bg-background"
      }`}
    >
      <nav aria-label="Primary navigation" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 min-h-[44px] font-serif text-xl font-semibold tracking-tight text-foreground hover:text-primary transition-colors"
          >
            <span className="font-mono text-xs uppercase tracking-widest px-1.5 py-0.5 border border-border text-muted-foreground">
              HR
            </span>
            <span>Hashfi Ronaldi</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 text-sm font-medium text-foreground hover:text-primary active:opacity-80 transition-colors"
              >
                <span className="font-mono text-xs text-muted-foreground">{item.index}</span>
                <span>{item.label}</span>
              </Link>
            ))}

            <div className="h-5 w-px bg-rule mx-2" aria-hidden="true" />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted
                  ? `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`
                  : "Toggle color theme"
              }
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 border border-border bg-card text-foreground hover:border-primary hover:text-primary active:bg-secondary transition-colors text-xs font-mono"
            >
              {mounted && resolvedTheme === "dark" ? (
                <>
                  <Sun className="w-4 h-4 mr-1.5" aria-hidden="true" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 mr-1.5" aria-hidden="true" />
                  <span>Dark</span>
                </>
              )}
            </button>

            <Link
              href="#contact"
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 ml-1 bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 active:opacity-80 transition-opacity"
            >
              Hire Me
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted
                  ? `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`
                  : "Toggle color theme"
              }
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-2.5 border border-border bg-card text-foreground hover:border-primary hover:text-primary active:bg-secondary transition-colors"
            >
              {mounted && resolvedTheme === "dark" ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 border border-border bg-card text-foreground hover:border-primary hover:text-primary active:bg-secondary transition-colors text-sm font-medium"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {isOpen ? (
                <>
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span>Close</span>
                </>
              ) : (
                <>
                  <Menu className="w-4 h-4" aria-hidden="true" />
                  <span>Menu</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div id="mobile-navigation-menu" className="md:hidden border-t border-rule py-4 bg-background">
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 min-h-[44px] px-3 py-2.5 text-base font-medium text-foreground hover:bg-card hover:text-primary active:bg-secondary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="font-mono text-xs text-muted-foreground">{item.index}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
              <div className="pt-3 px-3">
                <Link
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center w-full min-h-[44px] px-4 py-2.5 bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 active:opacity-80 transition-opacity"
                >
                  Hire Me
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
