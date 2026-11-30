import Link from "next/link"
import { Mail, Phone, ArrowUpRight } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-rule bg-card text-foreground py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-rule">
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground font-mono text-xs font-bold">
                HR
              </span>
              <h3 className="text-xl font-bold text-foreground">Hashfi Ronaldi</h3>
            </div>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              Frontend Engineer at Bank Mandiri &amp; Full Stack Developer building high-traffic mobile Progressive Web
              Apps, SaaS platforms, and enterprise dashboards.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="mailto:hashfironaldi@gmail.com"
                className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl border border-border bg-secondary text-xs font-mono font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>hashfironaldi@gmail.com</span>
              </Link>
              <Link
                href="tel:+628975418334"
                className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl border border-border bg-secondary text-xs font-mono font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>+628975418334</span>
              </Link>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono text-xs font-semibold text-primary mb-3">Section Directory</h4>
            <ul className="space-y-1">
              {[
                { href: "#about", label: "About" },
                { href: "#experience", label: "Experience" },
                { href: "#projects", label: "Projects" },
                { href: "#skills", label: "Skills" },
                { href: "#contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center min-h-[44px] text-sm font-medium text-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono text-xs font-semibold text-primary mb-3">Featured Deployments</h4>
            <ul className="space-y-1">
              <li>
                <Link
                  href="#projects"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  <span>Livin&apos; Auto &amp; Food PWA</span>
                </Link>
              </li>
              <li>
                <Link
                  href="https://closingan.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  <span>Closingan.id</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  href="https://olchat.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  <span>Olchat.ai</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.slice.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  <span>Slice.id</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-muted-foreground">
          <p>Engineered by Hashfi Ronaldi</p>
          <p>Cikarang, Jawa Barat, Indonesia</p>
        </div>
      </div>
    </footer>
  )
}
