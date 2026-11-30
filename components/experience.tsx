import { ArrowUpRight } from "lucide-react"

export function Experience() {
  const experiences = [
    {
      title: "Frontend Engineer",
      company: "Bank Mandiri (PT Bank Mandiri (Persero) Tbk)",
      location: "Jakarta",
      period: "June 2026 - Present",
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
      description:
        "Developing user-friendly web applications using Angular. Translating Figma design mockups into responsive interfaces for creator management solution in influencer marketing.",
      technologies: ["Angular", "Java Spring Boot"],
      website: "https://www.slice.id/",
    },
    {
      title: "Full Stack Developer",
      company: "PT Platinumetrix Global Inovasi",
      location: "Jakarta",
      period: "Jan 2020 - Jan 2024",
      description:
        "Developed web and mobile applications based on client needs. Helped companies transform and enhance data to support business decisions and build cost-effective strategies.",
      technologies: ["React", "Angular", "NodeJs", "Javascript", "Golang", "Python"],
    },
    {
      title: "Digital Advertiser",
      company: "Nikitajaya Store Online Shop",
      location: "Jakarta",
      period: "Jan 2019 - Oct 2019",
      description:
        "Facebook and Instagram advertising planner to reach monthly sales targets. Created landing pages and designed creative web content for advertising campaigns.",
      technologies: ["Facebook Ads", "Javascript"],
    },
    {
      title: "Frontend Developer",
      company: "8Villages",
      location: "Jakarta",
      period: "Aug 2018 - Oct 2018",
      description: "Bug solving and creating new features for Datahub.id dashboard (data collecting apps).",
      technologies: ["AngularJs"],
    },
  ]

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-rule bg-card/50 py-12 md:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-6 mb-8 border-b border-rule">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary mb-2">02 / Career Chronology</p>
            <h2 id="experience-heading" className="font-serif text-3xl sm:text-4xl font-normal text-foreground">
              Work Experience
            </h2>
          </div>
          <p className="font-mono text-xs text-muted-foreground mt-2 sm:mt-0">2018 - Present (5 Roles)</p>
        </div>

        <div className="divide-y divide-rule border-b border-rule">
          {experiences.map((exp, index) => (
            <article
              key={`${exp.company}-${index}`}
              className="py-7 md:py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              {/* Left Column: Period & Location Metadata */}
              <div className="md:col-span-4 space-y-1">
                <p className="font-mono text-sm font-medium text-foreground">{exp.period}</p>
                <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">{exp.location}</p>
              </div>

              {/* Right Column: Role, Company, Deliverables & Stack */}
              <div className="md:col-span-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-foreground">{exp.title}</h3>
                    <p className="text-base font-semibold text-primary mt-0.5">{exp.company}</p>
                  </div>

                  {exp.website && (
                    <a
                      href={exp.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-1.5 border border-border bg-background text-xs font-mono text-foreground hover:border-primary hover:text-primary transition-colors"
                    >
                      <span>{exp.website}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <p className="text-foreground/90 mb-5 leading-relaxed">{exp.description}</p>

                <ul aria-label={`Technologies used at ${exp.company}`} className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="font-mono text-xs px-2.5 py-1 border border-rule bg-background text-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
