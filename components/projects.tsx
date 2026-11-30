"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight, ChevronLeft, ChevronRight, Images, RotateCcw, Smartphone } from "lucide-react"
import Image from "next/image"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface GalleryItem {
  src: string
  caption: string
}

interface ProjectItem {
  title: string
  description: string
  technologies: string[]
  image?: string
  website?: string
  featured?: boolean
  category: "pwa" | "web" | "internal"
  badge?: string
  note?: string
  gallery?: GalleryItem[]
}

export function Projects() {
  const [scopeFilter, setScopeFilter] = useState<"all" | "featured" | "internal">("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [activeGalleryProject, setActiveGalleryProject] = useState<ProjectItem | null>(null)
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)

  const projects: ProjectItem[] = [
    {
      title: "Livin' Auto (Livin' by Mandiri)",
      description:
        "Integrated vehicle marketplace and online auto-loan Progressive Web App (PWA) inside the Livin' by Mandiri super app. Enables Bank Mandiri customers to browse new and used cars or motorcycles by brand and budget, run real-time credit and installment simulations, submit digital e-KTP KYC applications, and track loan approval through vehicle handover.",
      technologies: ["PWA", "React", "TypeScript", "WebView Integration", "REST API"],
      image: "/livin-auto/01-home.jpeg",
      featured: true,
      category: "pwa",
      badge: "In-App PWA",
      note: "Embedded inside the Livin' by Mandiri mobile super app (not accessible via standalone desktop browser).",
      gallery: [
        { src: "/livin-auto/01-home.jpeg", caption: "Livin' Auto Home: Brand discovery, budget filters & featured vehicles" },
        { src: "/livin-auto/02-loan-options.jpeg", caption: "Financing Options: New car catalog, SPK, used car, multipurpose & takeover loans" },
        { src: "/livin-auto/03-car-catalog.jpeg", caption: "Vehicle Catalog: Model search, price sorting & estimated monthly installments" },
        { src: "/livin-auto/04-vehicle-detail.jpeg", caption: "Vehicle Detail & Specs: Variant, color selector, OTR price & engine specs" },
        { src: "/livin-auto/05-credit-simulation.jpeg", caption: "Interactive Credit Simulation: Down payment, tenor (12 to 60 months) & insurance calculator" },
        { src: "/livin-auto/06-applicant-kyc.jpeg", caption: "Digital KYC & Spouse Data: e-KTP photo upload & joint-income verification" },
        { src: "/livin-auto/07-application-summary.jpeg", caption: "Application Review: Financing breakdown, insurance & applicant summary" },
        { src: "/livin-auto/08-submission-confirmed.jpeg", caption: "Submission Confirmed: Instant confirmation & financing partner dispatch" },
        { src: "/livin-auto/09-admin-verification.jpeg", caption: "Status Tracker: Administrative data & OJK credit verification stage" },
        { src: "/livin-auto/10-credit-approved.jpeg", caption: "Credit Offer Approved (50%): Approved financing limit & offer details" },
        { src: "/livin-auto/11-handover-tracking.jpeg", caption: "Vehicle Handover Stage (80%): Order fulfillment & delivery tracking" },
        { src: "/livin-auto/12-completed-breakdown.jpeg", caption: "Completed Financing (100%): Full installment, interest & fee breakdown" },
      ],
    },
    {
      title: "Livin' Food (Livin' by Mandiri)",
      description:
        "Integrated food and beverage ordering Progressive Web App (PWA) inside the Livin' by Mandiri super app. Enables millions of Bank Mandiri users to browse nearby merchants, place delivery, pick-up, or dine-in orders, track live courier locations, and pay directly from their Mandiri accounts without switching apps.",
      technologies: ["PWA", "React", "TypeScript", "WebView Integration", "REST API"],
      image: "/livin-food/01-home.jpeg",
      featured: true,
      category: "pwa",
      badge: "In-App PWA",
      note: "Embedded inside the Livin' by Mandiri mobile super app (not accessible via standalone desktop browser).",
      gallery: [
        { src: "/livin-food/01-home.jpeg", caption: "Livin' Food Home: Delivery, Pick-Up & Dine-In modes" },
        { src: "/livin-food/02-full-home.jpeg", caption: "Full Discovery Feed: Promos, categories & popular merchants" },
        { src: "/livin-food/03-delivery-nearby.jpeg", caption: "Nearby Merchants: Location-based restaurant listing" },
        { src: "/livin-food/04-search-restaurant.jpeg", caption: "Merchant & Menu Search: Real-time dish filtering" },
        { src: "/livin-food/05-order-preparing.jpeg", caption: "Order Status: Restaurant preparing order & receipt breakdown" },
        { src: "/livin-food/06-driver-tracking.jpeg", caption: "Live Courier Tracking: Real-time map & driver details" },
        { src: "/livin-food/07-order-on-the-way.jpeg", caption: "Delivery in Progress: Step-by-step status indicator" },
        { src: "/livin-food/08-order-arrived.jpeg", caption: "Order Completed: Delivery confirmation summary" },
        { src: "/livin-food/09-delivery-proof.jpeg", caption: "Delivery Timeline & Photo Proof: Pickup & drop-off verification" },
        { src: "/livin-food/10-restaurant-rating.jpeg", caption: "Merchant Rating & Feedback: Post-order customer review modal" },
        { src: "/livin-food/11-report-issue.jpeg", caption: "Issue Reporting: In-app customer support & photo evidence upload" },
      ],
    },
    {
      title: "Closingan.id",
      description:
        "Sales and order management platform built to help businesses close deals faster, reduce returns, and maintain customer retention. Automates inventory tracking, order pipelines, and customer chat workflows.",
      technologies: ["Next.js", "TypeScript", "Supabase", "OpenAI"],
      image: "/closingan.png",
      website: "https://closingan.id/",
      featured: true,
      category: "web",
      badge: "Web Platform",
    },
    {
      title: "Olchat.ai",
      description:
        "Automated customer service platform built for small and medium-sized businesses in Indonesia. Provides 24/7 customer inquiry handling, product knowledge responses, and ticket escalation in Bahasa Indonesia.",
      technologies: ["Next.js", "TypeScript", "Supabase", "OpenAI"],
      image: "/Olchat.png",
      website: "https://olchat.ai/",
      featured: true,
      category: "web",
      badge: "Web Platform",
    },
    {
      title: "Slice.id",
      description:
        "Creator payment and campaign platform that simplifies influencer payouts, tax compliance, digital contracts, and campaign reporting for brands and agencies.",
      technologies: ["Angular", "Java Spring Boot"],
      image: "/slice.png",
      website: "https://www.slice.id/",
      featured: true,
      category: "web",
      badge: "Web Platform",
    },
    {
      title: "Ministry of Finance HRIS (Internal Use)",
      description:
        "Departmental and personnel management dashboard for the Ministry of Finance. Handles employee promotion workflows, payroll calculation, and disbursement tracking.",
      technologies: ["Angular"],
      category: "internal",
    },
    {
      title: "UOB Wealth Management System (Internal Use)",
      description:
        "Backend wealth management platform for UOB Singapore. Conducted production error tracing, bug resolution, and architectural remediation for core banking modules.",
      technologies: ["Java Spring Boot", "JBoss", "Jenkins", "SVN"],
      category: "internal",
    },
    {
      title: "LPS Dashboard (Internal Use)",
      description:
        "Executive monitoring dashboard for Lembaga Penjamin Simpanan (Indonesia Deposit Insurance Corporation) to audit and track insured customer funds across partner banks.",
      technologies: ["Angular", "REST API", "Git"],
      category: "internal",
    },
    {
      title: "Danone KPI Dashboard (Internal Use)",
      description:
        "Cross-platform Key Performance Indicator dashboard for Danone operations, shipped as both a React web application and a React Native mobile client.",
      technologies: ["React", "React Native", "Node.js"],
      category: "internal",
    },
  ]

  const totalFeaturedCount = projects.filter((p) => p.featured).length
  const totalInternalCount = projects.filter((p) => !p.featured).length

  const openGallery = (project: ProjectItem, initialIndex = 0) => {
    setActiveGalleryProject(project)
    setActiveSlideIndex(initialIndex)
  }

  const galleryItems = activeGalleryProject?.gallery ?? []

  useEffect(() => {
    if (!activeGalleryProject || galleryItems.length === 0) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        setActiveSlideIndex((prev) => (prev + 1) % galleryItems.length)
      } else if (event.key === "ArrowLeft") {
        setActiveSlideIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [activeGalleryProject, galleryItems.length])

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredProjects = projects.filter((project) => {
    const matchesScope =
      scopeFilter === "all" ||
      (scopeFilter === "featured" && Boolean(project.featured)) ||
      (scopeFilter === "internal" && !project.featured)

    if (!matchesScope) return false
    if (!normalizedQuery) return true

    return (
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.description.toLowerCase().includes(normalizedQuery) ||
      project.technologies.some((t) => t.toLowerCase().includes(normalizedQuery))
    )
  })

  const pwaProjects = filteredProjects.filter((p) => p.category === "pwa")
  const webProjects = filteredProjects.filter((p) => p.category === "web")
  const internalProjects = filteredProjects.filter((p) => p.category === "internal")

  const resetFilters = () => {
    setScopeFilter("all")
    setSearchQuery("")
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-rule bg-secondary/40 py-10 md:py-16 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 mb-10 border-b border-rule">
          <div>
            <p className="font-mono text-xs font-semibold text-primary mb-2">
              03 / Selected Production &amp; Enterprise Work
            </p>
            <h2
              id="projects-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground"
            >
              Featured Projects
            </h2>
          </div>

          {/* Filter & Search Controls */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-3">
            <div role="group" aria-label="Filter projects by deployment type" className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", label: `All (${projects.length})` },
                  { id: "featured", label: `Public & PWA (${totalFeaturedCount})` },
                  { id: "internal", label: `Internal Systems (${totalInternalCount})` },
                ] as const
              ).map((tab) => {
                const isActive = scopeFilter === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setScopeFilter(tab.id)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-mono border transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground border-primary font-semibold"
                        : "bg-card text-foreground border-border hover:border-primary hover:text-primary"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-col">
              <label htmlFor="project-search" className="font-mono text-xs text-muted-foreground mb-1">
                Filter by stack or keyword
              </label>
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g. PWA, React, Angular"
                className="min-h-[44px] px-3.5 py-2 rounded-xl text-sm bg-card text-foreground border border-border placeholder:text-muted-foreground focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Empty State (R-27) */}
        {filteredProjects.length === 0 ? (
          <div role="status" className="rounded-2xl border border-rule bg-card p-8 sm:p-12 text-center">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
              No projects match &ldquo;{searchQuery}&rdquo;
            </h3>
            <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
              The current filter combination returned zero projects. Clear the search query or switch the deployment
              filter to view all {projects.length} systems.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 active:opacity-80 transition-opacity"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset Project Filters</span>
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {/* Tier 1A: Bank Mandiri Super-App Mobile PWAs (Distinct Spotlight Layout for RHYTHM 3 & R-14) */}
            {pwaProjects.length > 0 && (
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground">
                      Super-App Mobile PWAs (Livin&apos; by Mandiri)
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                      Embedded mobile applications running inside the Bank Mandiri super app. Click any screen to inspect the full user flow.
                    </p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    Showing {pwaProjects.length} of 2 Mobile PWAs
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {pwaProjects.map((project, index) => {
                    const gallery = project.gallery ?? []
                    return (
                      <article
                        key={project.title}
                        className="rounded-2xl border border-rule bg-card p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-6"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                          {/* Portrait Phone Frame Preview */}
                          {project.image && (
                            <div className="sm:col-span-5 flex flex-col items-center">
                              <button
                                type="button"
                                onClick={() => openGallery(project, 0)}
                                aria-label={`Open ${project.title} screen gallery (${gallery.length} screens)`}
                                className="relative w-full max-w-[180px] aspect-[9/16] rounded-2xl border-2 border-border bg-secondary overflow-hidden group shadow-sm hover:border-primary transition-colors"
                              >
                                <Image
                                  src={project.image}
                                  alt={`Mobile screen preview of ${project.title}`}
                                  width={320}
                                  height={568}
                                  priority={index === 0}
                                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                                />
                                <span className="absolute bottom-2.5 left-2.5 right-2.5 font-mono text-[11px] px-2.5 py-1.5 rounded-lg bg-card/95 text-foreground border border-rule font-semibold inline-flex items-center justify-center gap-1.5 shadow-sm">
                                  <Images className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                                  <span>{gallery.length} Screens</span>
                                </span>
                              </button>
                            </div>
                          )}

                          {/* Project Narrative & Mini Thumbnail Strip */}
                          <div className="sm:col-span-7 flex flex-col justify-between h-full space-y-4">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 mb-2">
                                {project.badge && (
                                  <span className="font-mono text-xs px-2.5 py-0.5 rounded-lg bg-primary text-primary-foreground font-semibold">
                                    {project.badge}
                                  </span>
                                )}
                                <span className="font-mono text-xs text-muted-foreground">Bank Mandiri</span>
                              </div>
                              <h4 className="text-xl sm:text-2xl font-bold text-foreground mb-2">{project.title}</h4>
                              <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                            </div>

                            {project.note && (
                              <div className="rounded-xl border border-rule bg-secondary/70 p-3 flex items-start gap-2.5">
                                <Smartphone className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                <p className="font-mono text-xs text-muted-foreground leading-relaxed">
                                  {project.note}
                                </p>
                              </div>
                            )}

                            {/* Quick Screen Jump Strip */}
                            {gallery.length > 1 && (
                              <div>
                                <p className="font-mono text-xs text-muted-foreground mb-2">
                                  Preview Screens (Click to open modal):
                                </p>
                                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                                  {gallery.slice(0, 5).map((item, idx) => (
                                    <button
                                      key={item.src}
                                      type="button"
                                      onClick={() => openGallery(project, idx)}
                                      aria-label={`Open ${project.title} screen ${idx + 1}: ${item.caption}`}
                                      className="relative shrink-0 w-11 h-16 rounded-lg border border-border overflow-hidden hover:border-primary transition-colors"
                                    >
                                      <Image
                                        src={item.src}
                                        alt={item.caption}
                                        width={88}
                                        height={128}
                                        className="w-full h-full object-cover object-top"
                                      />
                                    </button>
                                  ))}
                                  {gallery.length > 5 && (
                                    <button
                                      type="button"
                                      onClick={() => openGallery(project, 5)}
                                      aria-label={`View all ${gallery.length} screens of ${project.title}`}
                                      className="shrink-0 min-h-[44px] px-2.5 h-16 rounded-lg border border-border bg-secondary font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
                                    >
                                      +{gallery.length - 5}
                                    </button>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="pt-4 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <ul
                            aria-label={`Technologies used in ${project.title}`}
                            className="flex flex-wrap gap-1.5"
                          >
                            {project.technologies.map((tech) => (
                              <li
                                key={tech}
                                className="font-mono text-xs px-2.5 py-1 rounded-lg border border-rule bg-secondary text-foreground font-medium"
                              >
                                {tech}
                              </li>
                            ))}
                          </ul>

                          <button
                            type="button"
                            onClick={() => openGallery(project, 0)}
                            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 active:opacity-80 transition-opacity shrink-0"
                          >
                            <Images className="w-4 h-4" aria-hidden="true" />
                            <span>View {gallery.length} PWA Screens</span>
                          </button>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Tier 1B: Commercial Web Platforms */}
            {webProjects.length > 0 && (
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground">
                      Commercial Web &amp; SaaS Platforms
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                      Publicly deployed web applications for creator payouts, sales automation, and customer support.
                    </p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    Showing {webProjects.length} of 3 Web Platforms
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {webProjects.map((project) => (
                    <article
                      key={project.title}
                      className="flex flex-col rounded-2xl border border-rule bg-card overflow-hidden shadow-sm hover:border-border transition-colors"
                    >
                      {project.image && (
                        <div className="relative border-b border-rule bg-secondary aspect-[16/9] overflow-hidden">
                          <Image
                            src={project.image}
                            alt={`Screenshot of ${project.title} web application`}
                            width={640}
                            height={360}
                            className="w-full h-full object-cover object-top"
                          />
                          {project.badge && (
                            <span className="absolute top-3 right-3 font-mono text-xs px-2.5 py-1 rounded-lg bg-card/95 text-foreground border border-rule font-semibold">
                              {project.badge}
                            </span>
                          )}
                        </div>
                      )}

                      <div className="flex flex-col flex-1 p-5 sm:p-6">
                        <h4 className="text-xl font-bold text-foreground mb-2">{project.title}</h4>
                        <p className="text-sm text-muted-foreground mb-5 leading-relaxed flex-1">
                          {project.description}
                        </p>

                        <ul
                          aria-label={`Technologies used in ${project.title}`}
                          className="flex flex-wrap gap-1.5 mb-6"
                        >
                          {project.technologies.map((tech) => (
                            <li
                              key={tech}
                              className="font-mono text-xs px-2.5 py-1 rounded-lg border border-rule bg-secondary text-foreground font-medium"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>

                        {project.website && (
                          <div className="pt-4 border-t border-rule">
                            <a
                              href={project.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-between w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-border bg-secondary text-foreground text-sm font-semibold hover:border-primary hover:text-primary transition-colors"
                            >
                              <span>Visit {project.title}</span>
                              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </a>
                          </div>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* Tier 2: Internal Enterprise & Government Systems Ledger */}
            {internalProjects.length > 0 && (
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground">
                      Enterprise &amp; Government Internal Systems
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                      Private intranet and core banking systems engineered for government agencies and multinational enterprises.
                    </p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    Showing {internalProjects.length} of {totalInternalCount} Internal Systems
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  {internalProjects.map((project) => (
                    <article
                      key={project.title}
                      className="flex flex-col justify-between p-6 rounded-2xl border border-rule bg-card"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="font-mono text-xs font-semibold text-primary">Internal Enterprise System</span>
                        </div>
                        <h4 className="text-lg sm:text-xl font-bold text-foreground mb-2">{project.title}</h4>
                        <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{project.description}</p>
                      </div>

                      <ul aria-label={`Technologies used in ${project.title}`} className="flex flex-wrap gap-1.5 pt-2">
                        {project.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="font-mono text-xs px-2.5 py-1 rounded-lg border border-rule bg-secondary text-foreground font-medium"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* PWA Gallery Modal */}
      <Dialog
        open={Boolean(activeGalleryProject)}
        onOpenChange={(open) => {
          if (!open) setActiveGalleryProject(null)
        }}
      >
        <DialogContent className="max-w-4xl w-[95vw] max-h-[92vh] overflow-y-auto p-0 border-rule bg-card gap-0 rounded-2xl">
          {activeGalleryProject && galleryItems.length > 0 && (
            <div className="flex flex-col">
              <DialogHeader className="p-5 sm:p-6 border-b border-rule text-left">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-semibold text-primary">
                    In-App PWA Gallery
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    (Screen {activeSlideIndex + 1} of {galleryItems.length})
                  </span>
                </div>
                <DialogTitle className="text-xl sm:text-2xl font-bold text-foreground">
                  {activeGalleryProject.title}
                </DialogTitle>
                <DialogDescription className="text-xs sm:text-sm text-muted-foreground pt-1">
                  {activeGalleryProject.note}
                </DialogDescription>
              </DialogHeader>

              {/* Main Stage */}
              <div className="relative bg-secondary/60 border-b border-rule flex flex-col items-center justify-center p-4 sm:p-6">
                <div className="relative w-full max-w-sm h-[52vh] sm:h-[58vh] flex items-center justify-center">
                  <Image
                    src={galleryItems[activeSlideIndex].src}
                    alt={galleryItems[activeSlideIndex].caption}
                    fill
                    sizes="(max-width: 768px) 90vw, 420px"
                    className="object-contain"
                    priority
                  />
                </div>

                {/* Prev / Next Controls */}
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlideIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length)
                  }
                  aria-label="Previous screen"
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-border bg-card text-foreground hover:border-primary hover:text-primary transition-colors shadow-sm"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setActiveSlideIndex((prev) => (prev + 1) % galleryItems.length)}
                  aria-label="Next screen"
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-border bg-card text-foreground hover:border-primary hover:text-primary transition-colors shadow-sm"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>

                {/* Caption Bar */}
                <div className="mt-4 text-center px-4">
                  <p className="font-mono text-xs sm:text-sm text-foreground font-semibold">
                    {galleryItems[activeSlideIndex].caption}
                  </p>
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div className="p-4 sm:p-5 bg-card">
                <p className="font-mono text-xs text-muted-foreground mb-3">
                  All Screens ({galleryItems.length}): Use Arrow Keys or Click to Navigate
                </p>
                <div className="flex gap-2.5 overflow-x-auto pb-2">
                  {galleryItems.map((item, idx) => {
                    const isSelected = idx === activeSlideIndex
                    return (
                      <button
                        key={item.src}
                        type="button"
                        onClick={() => setActiveSlideIndex(idx)}
                        aria-label={`View screen ${idx + 1}: ${item.caption}`}
                        aria-current={isSelected ? "true" : undefined}
                        className={`relative shrink-0 w-16 h-24 rounded-lg border overflow-hidden transition-all ${
                          isSelected
                            ? "border-primary ring-2 ring-primary/40 opacity-100"
                            : "border-rule opacity-60 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={item.src}
                          alt={item.caption}
                          fill
                          sizes="64px"
                          className="object-cover object-top"
                        />
                        <span className="absolute bottom-0 right-0 font-mono text-[10px] px-1.5 py-0.5 rounded-tl-md bg-card/95 text-foreground border-t border-l border-rule font-semibold">
                          {idx + 1}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
