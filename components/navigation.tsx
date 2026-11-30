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
      setIsScrolled(window.scrollY > 16)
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
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
  ]

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  return (
    <header
      className={`sticky top-0 w-full z-50 border-b border-rule transition-all duration-200 ${
        isScrolled ? "bg-background/90 backdrop-blur-md shadow-sm" : "bg-background"
      }`}
    >
      <nav aria-label="Primary navigation" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="inline-flex items-center gap-3 min-h-[44px] text-lg font-bold tracking-tight text-foreground hover:text-primary transition-colors"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-primary text-primary-foreground font-mono text-xs font-bold tracking-wider">
              HR
            </span>
            <span>Hashfi Ronaldi</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 lg:gap-1.5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-medium text-foreground hover:bg-secondary hover:text-primary active:opacity-80 transition-colors"
              >
                {item.label}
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
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3.5 rounded-xl border border-border bg-card text-foreground hover:border-primary hover:text-primary active:bg-secondary transition-colors text-xs font-mono font-medium"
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
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 ml-1.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 active:opacity-80 transition-opacity"
            >
              Contact Hashfi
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
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-2.5 rounded-xl border border-border bg-card text-foreground hover:border-primary hover:text-primary active:bg-secondary transition-colors"
            >
              {mounted && resolvedTheme === "dark" ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 rounded-xl border border-border bg-card text-foreground hover:border-primary hover:text-primary active:bg-secondary transition-colors text-sm font-medium"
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
                  className="flex items-center min-h-[44px] px-3.5 py-2.5 rounded-xl text-base font-medium text-foreground hover:bg-secondary hover:text-primary active:bg-secondary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3 px-1">
                <Link
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 active:opacity-80 transition-opacity"
                >
                  Contact Hashfi
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
