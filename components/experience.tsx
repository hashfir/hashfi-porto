import { ArrowUpRight, Briefcase } from "lucide-react"

export function Experience() {
  const experiences = [
    {
      title: "Frontend Engineer",
      company: "Bank Mandiri (PT Bank Mandiri (Persero) Tbk)",
      location: "Jakarta",
      period: "June 2026 - Present",
      current: true,
      description:
        "Developing and scaling embedded Progressive Web Applications (PWAs) inside the Livin' by Mandiri super app ecosystem, including Livin' Auto (digital vehicle marketplace & online auto-loan simulation) and Livin' Food (integrated merchant discovery & food delivery).",
      technologies: ["React", "TypeScript", "PWA", "WebView Integration", "REST API"],
      website: "https://www.bankmandiri.co.id/",
    },
    {
      title: "Frontend Developer",
      company: "Slice.id",
      location: "Jakarta",
      period: "Jan 2024 - March 2025",
      current: false,
      description:
        "Developed creator management and automated payout interfaces using Angular. Translated Figma product specifications into responsive web workflows for influencer marketing campaigns, contract management, and tax reporting.",
      technologies: ["Angular", "Java Spring Boot"],
      website: "https://www.slice.id/",
    },
    {
      title: "Full Stack Developer",
      company: "PT Platinumetrix Global Inovasi",
      location: "Jakarta",
      period: "Jan 2020 - Jan 2024",
      current: false,
      description:
        "Built enterprise web and mobile applications for major banking, government, and FMCG clients (including Ministry of Finance, UOB Singapore, LPS, and Danone). Transformed operational data into executive KPI dashboards.",
      technologies: ["React", "Angular", "Node.js", "JavaScript", "Golang", "Python"],
    },
    {
      title: "Digital Advertiser",
      company: "Nikitajaya Store Online Shop",
      location: "Jakarta",
      period: "Jan 2019 - Oct 2019",
      current: false,
      description:
        "Managed Facebook and Instagram campaign funnels to hit monthly e-commerce revenue targets. Built conversion landing pages and web creatives for product promotions.",
      technologies: ["Facebook Ads", "JavaScript"],
    },
    {
      title: "Frontend Developer",
      company: "8Villages",
      location: "Jakarta",
      period: "Aug 2018 - Oct 2018",
      current: false,
      description:
        "Resolved production UI bugs and built data-collection dashboard modules for the Datahub.id field platform.",
      technologies: ["AngularJS"],
    },
  ]

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-rule py-10 md:py-16 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 mb-10 border-b border-rule">
          <div>
            <p className="font-mono text-xs font-semibold text-primary mb-2">02 / Career Chronology</p>
            <h2
              id="experience-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground"
            >
              Work Experience
            </h2>
          </div>
          <p className="font-mono text-xs text-muted-foreground mt-2 sm:mt-0">2018 - Present (5 Roles)</p>
        </div>

        <div className="space-y-4 sm:space-y-5">
          {experiences.map((exp, index) => (
            <article
              key={`${exp.company}-${index}`}
              className={`rounded-2xl border p-6 sm:p-8 transition-colors ${
                exp.current
                  ? "border-primary bg-card shadow-sm"
                  : "border-rule bg-card hover:border-border"
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
                {/* Left Column: Period, Status & Location */}
                <div className="md:col-span-4 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs sm:text-sm font-semibold text-foreground">
                      {exp.period}
                    </span>
                    {exp.current && (
                      <span className="font-mono text-xs px-2.5 py-0.5 rounded-lg bg-primary text-primary-foreground font-semibold">
                        Current Role
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-xs text-muted-foreground">{exp.location}</p>
                </div>

                {/* Right Column: Role, Company, Deliverables & Stack */}
                <div className="md:col-span-8">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
                        <Briefcase className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                        <span>{exp.title}</span>
                      </h3>
                      <p className="text-base font-semibold text-primary mt-1">{exp.company}</p>
                    </div>

                    {exp.website && (
                      <a
                        href={exp.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-border bg-secondary text-xs font-mono font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
                      >
                        <span>Visit Company Site</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <p className="text-sm sm:text-base text-muted-foreground mb-5 leading-relaxed">
                    {exp.description}
                  </p>

                  <ul aria-label={`Technologies used at ${exp.company}`} className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="font-mono text-xs px-3 py-1 rounded-lg border border-rule bg-secondary text-foreground font-medium"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
