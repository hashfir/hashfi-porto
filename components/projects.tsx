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
        "Integrated vehicle marketplace and online auto-loan Progressive Web App (PWA) inside the Livin' by Mandiri super app. Allows Bank Mandiri customers to browse new and used cars or motorcycles by brand and budget, run real-time credit and installment simulations, submit digital e-KTP KYC applications, and track loan approval through vehicle handover.",
      technologies: ["PWA", "React", "TypeScript", "WebView Integration", "REST API"],
      image: "/livin-auto/01-home.jpeg",
      featured: true,
      badge: "In-App PWA",
      note: "Embedded inside the Livin' by Mandiri mobile super app (not accessible via standalone desktop browser).",
      gallery: [
        { src: "/livin-auto/01-home.jpeg", caption: "Livin' Auto Home — Brand discovery, budget filters & featured vehicles" },
        { src: "/livin-auto/02-loan-options.jpeg", caption: "Financing Options — New car catalog, SPK, used car, multipurpose & takeover loans" },
        { src: "/livin-auto/03-car-catalog.jpeg", caption: "Vehicle Catalog — Model search, price sorting & estimated monthly installments" },
        { src: "/livin-auto/04-vehicle-detail.jpeg", caption: "Vehicle Detail & Specs — Variant, color selector, OTR price & engine specs" },
        { src: "/livin-auto/05-credit-simulation.jpeg", caption: "Interactive Credit Simulation — Down payment, tenor (12–60 mos) & insurance calculator" },
        { src: "/livin-auto/06-applicant-kyc.jpeg", caption: "Digital KYC & Spouse Data — e-KTP photo upload & joint-income verification" },
        { src: "/livin-auto/07-application-summary.jpeg", caption: "Application Review — Financing breakdown, insurance & applicant summary" },
        { src: "/livin-auto/08-submission-confirmed.jpeg", caption: "Submission Confirmed — Instant confirmation & financing partner dispatch" },
        { src: "/livin-auto/09-admin-verification.jpeg", caption: "Status Tracker — Administrative data & OJK credit verification stage" },
        { src: "/livin-auto/10-credit-approved.jpeg", caption: "Credit Offer Approved (50%) — Approved financing limit & offer details" },
        { src: "/livin-auto/11-handover-tracking.jpeg", caption: "Vehicle Handover Stage (80%) — Order fulfillment & delivery tracking" },
        { src: "/livin-auto/12-completed-breakdown.jpeg", caption: "Completed Financing (100%) — Full installment, interest & fee breakdown" },
      ],
    },
    {
      title: "Livin' Food (Livin' by Mandiri)",
      description:
        "Integrated food and beverage ordering Progressive Web App (PWA) inside the Livin' by Mandiri super app. Enables millions of Bank Mandiri users to browse nearby merchants, place delivery, pick-up, or dine-in orders, track live courier locations, and pay directly from their Mandiri accounts without switching apps.",
      technologies: ["PWA", "React", "TypeScript", "WebView Integration", "REST API"],
      image: "/livin-food/01-home.jpeg",
      featured: true,
      badge: "In-App PWA",
      note: "Embedded inside the Livin' by Mandiri mobile super app (not accessible via standalone desktop browser).",
      gallery: [
        { src: "/livin-food/01-home.jpeg", caption: "Livin' Food Home — Delivery, Pick-Up & Dine-In modes" },
        { src: "/livin-food/02-full-home.jpeg", caption: "Full Discovery Feed — Promos, categories & popular merchants" },
        { src: "/livin-food/03-delivery-nearby.jpeg", caption: "Nearby Merchants — Location-based restaurant listing" },
        { src: "/livin-food/04-search-restaurant.jpeg", caption: "Merchant & Menu Search — Real-time dish filtering" },
        { src: "/livin-food/05-order-preparing.jpeg", caption: "Order Status — Restaurant preparing order & receipt breakdown" },
        { src: "/livin-food/06-driver-tracking.jpeg", caption: "Live Courier Tracking — Real-time map & driver details" },
        { src: "/livin-food/07-order-on-the-way.jpeg", caption: "Delivery in Progress — Step-by-step status indicator" },
        { src: "/livin-food/08-order-arrived.jpeg", caption: "Order Completed — Delivery confirmation summary" },
        { src: "/livin-food/09-delivery-proof.jpeg", caption: "Delivery Timeline & Photo Proof — Pickup & drop-off verification" },
        { src: "/livin-food/10-restaurant-rating.jpeg", caption: "Merchant Rating & Feedback — Post-order customer review modal" },
        { src: "/livin-food/11-report-issue.jpeg", caption: "Issue Reporting — In-app customer support & photo evidence upload" },
      ],
    },
    {
      title: "Closingan.id",
      description:
        "An AI-powered sales and order management platform designed to help businesses close deals faster, reduce returns, and maintain customer loyalty. Automates everything from inventory to customer chat within an integrated AI system.",
      technologies: ["Next.js", "TypeScript", "Supabase", "OpenAI"],
      image: "/closingan.png",
      website: "https://closingan.id/",
      featured: true,
    },
    {
      title: "Olchat.ai",
      description:
        "An AI-powered automated customer service designed to help small and medium-sized businesses manage customer interactions efficiently. Features 24/7 AI assistant chat with Indonesian language support.",
      technologies: ["Next.js", "TypeScript", "Supabase", "OpenAI"],
      image: "/Olchat.png",
      website: "https://olchat.ai/",
      featured: true,
    },
    {
      title: "Slice.id",
      description:
        "Creator payment platform that simplifies payments, taxes, contracts, and reporting for influencer marketing. Built with Angular and Java Spring Boot.",
      technologies: ["Angular", "Java Spring Boot"],
      image: "/slice.png",
      website: "https://www.slice.id/",
      featured: true,
    },
    {
      title: "Ministry of Finance HRIS (Internal Use)",
      description:
        "Comprehensive web dashboard to manage all departments and personnel within the Ministry of Finance. Includes employee promotion tracking, payroll management, and payment processing.",
      technologies: ["Angular"],
    },
    {
      title: "UOB Wealth Management System (Internal Use)",
      description:
        "Wealth management system for UOB Singapore. Responsible for error tracing, bug fixing, and providing error resolution recommendations for backend components.",
      technologies: ["Java Spring Boot", "JBoss", "Jenkins", "SVN"],
    },
    {
      title: "LPS Dashboard (Internal Use)",
      description:
        "Web dashboard for Lembaga Penjamin Simpanan (Government Deposit Insurance Corporation) to manage customer funds deposited in banks.",
      technologies: ["Angular", "REST API", "Git"],
    },
    {
      title: "Danone KPI Dashboard (Internal Use)",
      description:
        "Web and mobile Key Performance Indicator dashboard for Danone. Built both web version with React and mobile version with React Native.",
      technologies: ["React", "React Native", "Node.js"],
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

  const featuredProjects = filteredProjects.filter((p) => p.featured)
  const internalProjects = filteredProjects.filter((p) => !p.featured)

  const resetFilters = () => {
    setScopeFilter("all")
    setSearchQuery("")
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-rule py-12 md:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 mb-10 border-b border-rule">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary mb-2">
              03 / Selected Production &amp; Enterprise Work
            </p>
            <h2 id="projects-heading" className="font-serif text-3xl sm:text-4xl font-normal text-foreground">
              Featured Projects
            </h2>
          </div>

          {/* Filter & Search Controls */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-3">
            <div role="group" aria-label="Filter projects by deployment type" className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", label: `All (${projects.length})` },
                  { id: "featured", label: `Public Platforms (${totalFeaturedCount})` },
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
                    className={`min-h-[44px] px-3.5 py-2 text-xs font-mono border transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground border-primary font-medium"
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
                placeholder="e.g. PWA, Angular, Next.js"
                className="min-h-[44px] px-3 py-2 text-sm bg-card text-foreground border border-border placeholder:text-muted-foreground focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Empty State (R-27) */}
        {filteredProjects.length === 0 ? (
          <div role="status" className="border border-rule bg-card p-8 sm:p-12 text-center">
            <h3 className="font-serif text-2xl font-normal text-foreground mb-2">
              No projects match &ldquo;{searchQuery}&rdquo;
            </h3>
            <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
              The current filter combination returned zero projects. Clear the search query or switch the deployment
              filter to view all {projects.length} systems.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 active:opacity-80 transition-opacity"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset Project Filters</span>
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {/* Tier 1: Flagship Public Platforms with Real Screenshots */}
            {featuredProjects.length > 0 && (
              <div>
                <div className="flex items-baseline justify-between mb-6">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Live Commercial Platforms
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    Showing {featuredProjects.length} of {totalFeaturedCount}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredProjects.map((project, index) => {
                    const hasGallery = Boolean(project.gallery && project.gallery.length > 0)
                    return (
                      <article
                        key={project.title}
                        className="flex flex-col border border-rule bg-card overflow-hidden"
                      >
                        {project.image && (
                          <div
                            onClick={hasGallery ? () => openGallery(project, 0) : undefined}
                            className={`relative border-b border-rule bg-background aspect-[16/9] overflow-hidden ${
                              hasGallery ? "cursor-pointer group" : ""
                            }`}
                          >
                            <Image
                              src={project.image}
                              alt={`Screenshot of ${project.title} application interface`}
                              width={640}
                              height={360}
                              priority={index === 0}
                              className={`w-full h-full object-cover object-top transition-transform duration-300 ${
                                hasGallery ? "group-hover:scale-105" : ""
                              }`}
                            />
                            <div className="absolute top-3 right-3 flex items-center gap-1.5">
                              {project.badge && (
                                <span className="font-mono text-xs px-2.5 py-1 bg-card/95 text-foreground border border-rule font-medium">
                                  {project.badge}
                                </span>
                              )}
                              <span className="font-mono text-xs px-2.5 py-1 bg-primary text-primary-foreground font-medium">
                                Featured
                              </span>
                            </div>
                            {hasGallery && (
                              <div className="absolute bottom-3 left-3 font-mono text-xs px-2.5 py-1 bg-background/90 text-foreground border border-rule inline-flex items-center gap-1.5">
                                <Images className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                                <span>{project.gallery?.length} Screens</span>
                              </div>
                            )}
                          </div>
                        )}

                        <div className="flex flex-col flex-1 p-5 sm:p-6">
                          <h4 className="font-serif text-2xl font-normal text-foreground mb-2">{project.title}</h4>
                          <p className="text-sm text-foreground/90 mb-4 leading-relaxed flex-1">
                            {project.description}
                          </p>

                          {project.note && (
                            <p className="font-mono text-xs text-muted-foreground mb-4 p-2.5 border border-rule bg-background/60 flex items-start gap-2">
                              <Smartphone className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{project.note}</span>
                            </p>
                          )}

                          <ul
                            aria-label={`Technologies used in ${project.title}`}
                            className="flex flex-wrap gap-1.5 mb-6"
                          >
                            {project.technologies.map((tech) => (
                              <li
                                key={tech}
                                className="font-mono text-xs px-2 py-0.5 border border-rule bg-background text-foreground"
                              >
                                {tech}
                              </li>
                            ))}
                          </ul>

                          {(project.website || hasGallery) && (
                            <div className="pt-4 border-t border-rule flex flex-col gap-2">
                              {hasGallery && (
                                <button
                                  type="button"
                                  onClick={() => openGallery(project, 0)}
                                  className="inline-flex items-center justify-between w-full min-h-[44px] px-4 py-2.5 bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 active:opacity-80 transition-opacity"
                                >
                                  <span>View PWA Screen Gallery ({project.gallery?.length})</span>
                                  <Images className="w-4 h-4" aria-hidden="true" />
                                </button>
                              )}
                              {project.website && (
                                <a
                                  href={project.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center justify-between w-full min-h-[44px] px-4 py-2.5 bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 active:opacity-80 transition-opacity"
                                >
                                  <span>Visit {project.title}</span>
                                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </article>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Tier 2: Internal Enterprise & Government Systems Ledger */}
            {internalProjects.length > 0 && (
              <div>
                <div className="flex items-baseline justify-between mb-6">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Enterprise &amp; Government Internal Systems
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    Showing {internalProjects.length} of {totalInternalCount}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-rule bg-card">
                  {internalProjects.map((project) => (
                    <article key={project.title} className="flex flex-col justify-between p-6 border-r border-b border-rule">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="font-mono text-xs text-primary">Internal Deployment</span>
                        </div>
                        <h4 className="font-serif text-xl font-normal text-foreground mb-2.5">{project.title}</h4>
                        <p className="text-sm text-foreground/90 mb-5 leading-relaxed">{project.description}</p>
                      </div>

                      <ul aria-label={`Technologies used in ${project.title}`} className="flex flex-wrap gap-1.5 pt-2">
                        {project.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="font-mono text-xs px-2.5 py-1 border border-rule bg-background text-foreground"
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
        <DialogContent className="max-w-4xl w-[95vw] max-h-[92vh] overflow-y-auto p-0 border-rule bg-card gap-0 sm:rounded-none">
          {activeGalleryProject && galleryItems.length > 0 && (
            <div className="flex flex-col">
              <DialogHeader className="p-5 sm:p-6 border-b border-rule text-left">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-mono text-xs uppercase tracking-widest text-primary">
                    In-App PWA Gallery
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    &bull; Screen {activeSlideIndex + 1} of {galleryItems.length}
                  </span>
                </div>
                <DialogTitle className="font-serif text-2xl font-normal text-foreground">
                  {activeGalleryProject.title}
                </DialogTitle>
                <DialogDescription className="text-xs sm:text-sm text-muted-foreground pt-1">
                  {activeGalleryProject.note}
                </DialogDescription>
              </DialogHeader>

              {/* Main Stage */}
              <div className="relative bg-background border-b border-rule flex flex-col items-center justify-center p-4 sm:p-6">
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
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-rule bg-card text-foreground hover:border-primary hover:text-primary transition-colors shadow-sm"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setActiveSlideIndex((prev) => (prev + 1) % galleryItems.length)}
                  aria-label="Next screen"
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-rule bg-card text-foreground hover:border-primary hover:text-primary transition-colors shadow-sm"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>

                {/* Caption Bar */}
                <div className="mt-4 text-center px-4">
                  <p className="font-mono text-xs sm:text-sm text-foreground font-medium">
                    {galleryItems[activeSlideIndex].caption}
                  </p>
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div className="p-4 sm:p-5 bg-card">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">
                  All Screens ({galleryItems.length}) — Use Arrow Keys or Click to Navigate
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
                        className={`relative shrink-0 w-16 h-24 border overflow-hidden transition-all ${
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
                        <span className="absolute bottom-0 right-0 font-mono text-[10px] px-1 bg-background/90 text-foreground border-t border-l border-rule">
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
