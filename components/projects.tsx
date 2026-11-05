"use client"

import { useState } from "react"
import { ArrowUpRight, RotateCcw } from "lucide-react"
import Image from "next/image"

interface ProjectItem {
  title: string
  description: string
  technologies: string[]
  image?: string
  website?: string
  featured?: boolean
}

export function Projects() {
  const [scopeFilter, setScopeFilter] = useState<"all" | "featured" | "internal">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const projects: ProjectItem[] = [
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
                  { id: "all", label: "All (7)" },
                  { id: "featured", label: "Public Platforms (3)" },
                  { id: "internal", label: "Internal Systems (4)" },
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
                placeholder="e.g. Angular, Next.js, OpenAI"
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
              filter to view all 7 systems.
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
                    Showing {featuredProjects.length} of 3
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredProjects.map((project, index) => (
                    <article
                      key={project.title}
                      className="flex flex-col border border-rule bg-card overflow-hidden"
                    >
                      {project.image && (
                        <div className="relative border-b border-rule bg-background aspect-[16/9] overflow-hidden">
                          <Image
                            src={project.image}
                            alt={`Screenshot of ${project.title} application interface`}
                            width={640}
                            height={360}
                            priority={index === 0}
                            className="w-full h-full object-cover object-top"
                          />
                          <span className="absolute top-3 right-3 font-mono text-xs px-2.5 py-1 bg-primary text-primary-foreground font-medium">
                            Featured
                          </span>
                        </div>
                      )}

                      <div className="flex flex-col flex-1 p-5 sm:p-6">
                        <h4 className="font-serif text-2xl font-normal text-foreground mb-2">{project.title}</h4>
                        <p className="text-sm text-foreground/90 mb-5 leading-relaxed flex-1">{project.description}</p>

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

                        {project.website && (
                          <div className="pt-4 border-t border-rule">
                            <a
                              href={project.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-between w-full min-h-[44px] px-4 py-2.5 bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 active:opacity-80 transition-opacity"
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
                <div className="flex items-baseline justify-between mb-6">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Enterprise &amp; Government Internal Systems
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    Showing {internalProjects.length} of 4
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
    </section>
  )
}
