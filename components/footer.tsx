import Link from "next/link"
import { Mail, Phone, ArrowUpRight } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-rule bg-card text-foreground py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-rule">
          <div className="md:col-span-6">
            <h3 className="font-serif text-2xl font-normal text-foreground mb-3">Hashfi Ronaldi</h3>
            <p className="text-sm text-muted-foreground mb-5 max-w-md leading-relaxed">
              Full Stack Developer passionate about creating innovative solutions and helping businesses grow through
              technology.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="mailto:hashfironaldi@gmail.com"
                className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 border border-border bg-background text-xs font-mono text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>hashfironaldi@gmail.com</span>
              </Link>
              <Link
                href="tel:+628975418334"
                className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 border border-border bg-background text-xs font-mono text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>+628975418334</span>
              </Link>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">Quick Links</h4>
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
                    className="inline-flex items-center min-h-[44px] text-sm text-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">Current Work</h4>
            <ul className="space-y-1">
              <li>
                <Link
                  href="https://www.slice.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm text-foreground hover:text-primary transition-colors"
                >
                  <span>Slice.id</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  href="https://olchat.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm text-foreground hover:text-primary transition-colors"
                >
                  <span>Olchat.ai</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-muted-foreground">
          <p>Made by Hashfi Ronaldi</p>
          <p>Cikarang, Jawa Barat, Indonesia</p>
        </div>
      </div>
    </footer>
  )
}
