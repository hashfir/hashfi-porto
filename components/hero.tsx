"use client"

import { useState } from "react"
import { Mail, MapPin, Phone, Smartphone } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function Hero() {
  const [activePreview, setActivePreview] = useState<"auto" | "food">("auto")

  const pwaPreviews = {
    auto: {
      name: "Livin' Auto PWA",
      context: "Vehicle Marketplace & Online Auto-Loan inside Livin' by Mandiri",
      src: "/livin-auto/01-home.jpeg",
      alt: "Livin' Auto PWA home screen inside Livin' by Mandiri super app",
      screens: "12 Interactive Screens",
    },
    food: {
      name: "Livin' Food PWA",
      context: "Merchant Discovery & Food Delivery inside Livin' by Mandiri",
      src: "/livin-food/01-home.jpeg",
      alt: "Livin' Food PWA home screen inside Livin' by Mandiri super app",
      screens: "11 Interactive Screens",
    },
  }

  const currentPreview = pwaPreviews[activePreview]

  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-rule py-10 md:py-16 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Primary Introduction */}
          <div className="lg:col-span-7 space-y-6">
            <h1
              id="hero-heading"
              className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.12]"
            >
              Hashfi Ronaldi
              <span className="block text-xl sm:text-2xl lg:text-3xl font-semibold text-primary mt-3 tracking-normal">
                Frontend Engineer at Bank Mandiri &amp; Full Stack Developer
              </span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Software engineer with over 6 years of production experience building high-traffic mobile Progressive Web
              Apps (PWAs), creator platforms, and enterprise web dashboards. Currently engineering embedded super-app
              experiences (<strong className="text-foreground font-semibold">Livin&apos; Auto</strong> and{" "}
              <strong className="text-foreground font-semibold">Livin&apos; Food</strong>) inside{" "}
              <strong className="text-foreground font-semibold">Livin&apos; by Mandiri</strong> using React,
              TypeScript, Angular, and Node.js.
            </p>

            {/* Primary Action Controls */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="#projects"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 active:opacity-80 transition-opacity shadow-sm"
              >
                Browse Featured Projects
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-xl border border-border bg-card text-foreground text-sm font-semibold hover:border-primary hover:text-primary active:bg-secondary transition-colors"
              >
                Send a Message
              </Link>
            </div>

            {/* Direct Coordinates Bar */}
            <dl
              aria-label="Direct contact coordinates"
              className="pt-6 border-t border-rule grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm"
            >
              <div className="rounded-xl border border-rule bg-card p-3.5">
                <dt className="font-mono text-xs text-muted-foreground mb-1">Base Location</dt>
                <dd className="flex items-center gap-2 text-foreground font-medium">
                  <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Cikarang, Indonesia</span>
                </dd>
              </div>

              <div className="rounded-xl border border-rule bg-card p-3.5">
                <dt className="font-mono text-xs text-muted-foreground mb-1">Direct Phone</dt>
                <dd>
                  <Link
                    href="tel:+628975418334"
                    className="inline-flex items-center gap-2 min-h-[44px] -my-2 text-foreground font-mono text-xs sm:text-sm font-medium hover:text-primary transition-colors"
                  >
                    <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <span>+628975418334</span>
                  </Link>
                </dd>
              </div>

              <div className="rounded-xl border border-rule bg-card p-3.5">
                <dt className="font-mono text-xs text-muted-foreground mb-1">Email Dispatch</dt>
                <dd>
                  <Link
                    href="mailto:hashfironaldi@gmail.com"
                    className="inline-flex items-center gap-2 min-h-[44px] -my-2 text-foreground text-xs sm:text-sm font-medium hover:text-primary transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <span>hashfironaldi@gmail.com</span>
                  </Link>
                </dd>
              </div>
            </dl>
          </div>

          {/* Interactive Super-App PWA Device Preview */}
          <aside
            aria-label="Interactive Livin' by Mandiri PWA Showcase"
            className="lg:col-span-5 w-full rounded-2xl border border-rule bg-card p-5 sm:p-6 shadow-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-rule">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold text-foreground">
                  In-App PWA Showcase
                </span>
              </div>

              <div role="group" aria-label="Switch active PWA preview" className="flex gap-1.5">
                <button
                  type="button"
                  aria-pressed={activePreview === "auto"}
                  onClick={() => setActivePreview("auto")}
                  className={`min-h-[44px] px-3 py-1.5 rounded-xl font-mono text-xs font-medium border transition-colors ${
                    activePreview === "auto"
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-secondary text-foreground border-border hover:border-primary"
                  }`}
                >
                  Livin&apos; Auto
                </button>
                <button
                  type="button"
                  aria-pressed={activePreview === "food"}
                  onClick={() => setActivePreview("food")}
                  className={`min-h-[44px] px-3 py-1.5 rounded-xl font-mono text-xs font-medium border transition-colors ${
                    activePreview === "food"
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-secondary text-foreground border-border hover:border-primary"
                  }`}
                >
                  Livin&apos; Food
                </button>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[260px] aspect-[9/16] rounded-2xl border-2 border-border bg-secondary overflow-hidden shadow-sm">
              <Image
                src={currentPreview.src}
                alt={currentPreview.alt}
                width={390}
                height={693}
                priority
                fetchPriority="high"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="mt-4 pt-4 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-foreground">{currentPreview.name}</p>
                <p className="text-xs text-muted-foreground">{currentPreview.context}</p>
              </div>
              <Link
                href="#projects"
                className="inline-flex items-center justify-center min-h-[44px] px-3.5 py-2 rounded-xl border border-border bg-secondary text-xs font-mono font-semibold text-foreground hover:border-primary hover:text-primary transition-colors shrink-0"
              >
                Open Gallery ({currentPreview.screens.split(" ")[0]})
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
