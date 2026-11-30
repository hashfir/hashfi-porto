import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="border-b border-rule py-12 md:py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Primary Editorial Introduction */}
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-widest text-primary mb-4">
              Full Stack Developer &amp; Software Engineer
            </p>
            <h1
              id="hero-heading"
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-foreground mb-6 leading-[1.1]"
            >
              Hashfi Ronaldi
            </h1>

            <p className="text-base sm:text-lg text-foreground/90 mb-8 max-w-2xl leading-relaxed">
              Proactive and results-driven software engineer with over 5 years of experience in developing tailored web
              and mobile applications. Proficient in JavaScript, React, Angular, and Node.js. Specialized in
              transforming data for data-driven decision-making and creating high-impact solutions.
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href="#projects"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 active:opacity-80 transition-opacity"
              >
                View My Work
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 border border-border bg-card text-foreground text-sm font-medium hover:border-primary hover:text-primary active:bg-secondary transition-colors"
              >
                Get In Touch
              </Link>
            </div>
          </div>

          {/* Technical Dispatch & Coordinates Ledger */}
          <aside
            aria-label="Contact coordinates and active platforms"
            className="lg:col-span-4 w-full border border-rule bg-card p-5 sm:p-6"
          >
            <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground pb-3 mb-4 border-b border-rule">
              Coordinates &amp; Direct Dispatch
            </h2>

            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-mono text-xs text-muted-foreground mb-1">Location</dt>
                <dd className="flex items-center gap-2 text-foreground font-medium">
                  <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Cikarang, Jawa Barat, Indonesia</span>
                </dd>
              </div>

              <div>
                <dt className="font-mono text-xs text-muted-foreground mb-1">Direct Phone</dt>
                <dd>
                  <Link
                    href="tel:+628975418334"
                    className="inline-flex items-center gap-2 min-h-[44px] text-foreground font-medium hover:text-primary transition-colors"
                  >
                    <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <span className="font-mono">+628975418334</span>
                  </Link>
                </dd>
              </div>

              <div>
                <dt className="font-mono text-xs text-muted-foreground mb-1">Electronic Mail</dt>
                <dd>
                  <Link
                    href="mailto:hashfironaldi@gmail.com"
                    className="inline-flex items-center gap-2 min-h-[44px] text-foreground font-medium hover:text-primary transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <span>hashfironaldi@gmail.com</span>
                  </Link>
                </dd>
              </div>
            </dl>

            <div className="mt-6 pt-4 border-t border-rule">
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-2">
                Active Production Work
              </p>
              <div className="flex flex-col gap-1">
                <Link
                  href="#projects"
                  className="inline-flex items-center justify-between min-h-[44px] px-3 py-2 border border-transparent hover:border-border hover:bg-background text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  <span>Livin&apos; by Mandiri (Auto &amp; Food PWA)</span>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
                </Link>
                <Link
                  href="https://closingan.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between min-h-[44px] px-3 py-2 border border-transparent hover:border-border hover:bg-background text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  <span>Closingan.id</span>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
                </Link>
                <Link
                  href="https://olchat.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between min-h-[44px] px-3 py-2 border border-transparent hover:border-border hover:bg-background text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  <span>Olchat.ai</span>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
