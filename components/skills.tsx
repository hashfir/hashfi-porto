export function Skills() {
  const skillCategories = [
    {
      index: "04.1",
      title: "Frontend & Mobile PWA",
      skills: ["React", "TypeScript", "Next.js", "Angular", "JavaScript", "PWA", "WebView Integration", "HTML/CSS"],
      level: "Advanced",
      featured: true,
    },
    {
      index: "04.2",
      title: "Backend Architecture",
      skills: ["Node.js", "Java Spring Boot", "Golang", "Python", "PHP", "REST API"],
      level: "Intermediate",
      featured: true,
    },
    {
      index: "04.3",
      title: "Database Systems",
      skills: ["PostgreSQL", "MySQL", "Supabase"],
      level: "Intermediate",
      featured: false,
    },
    {
      index: "04.4",
      title: "Cross-Platform Mobile",
      skills: ["React Native", "Android Development"],
      level: "Intermediate",
      featured: false,
    },
    {
      index: "04.5",
      title: "Cloud & LLM Integration",
      skills: ["OpenAI API", "Supabase Auth & Storage", "Cloud Deployment"],
      level: "Intermediate",
      featured: false,
    },
    {
      index: "04.6",
      title: "DevOps & Release Tooling",
      skills: ["Git", "Jenkins", "SVN", "JBoss", "CI/CD Workflows"],
      level: "Intermediate",
      featured: false,
    },
  ]

  const expertisePillars = [
    {
      title: "Programming Paradigms",
      description: "Object-Oriented Programming (OOP), Procedural & Functional Component Architecture",
    },
    {
      title: "Engineering Practices",
      description: "Version Control (Git), Agile Sprint Delivery, Code Review & Production Debugging",
    },
    {
      title: "Deployment & Delivery",
      description: "Super-App WebView Packaging, CI/CD Pipelines & Cloud Application Hosting",
    },
  ]

  const primaryDomains = skillCategories.filter((c) => c.featured)
  const supportingDomains = skillCategories.filter((c) => !c.featured)

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-rule py-10 md:py-16 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 mb-10 border-b border-rule">
          <div>
            <p className="font-mono text-xs font-semibold text-primary mb-2">
              04 / Technical Stack &amp; Capabilities
            </p>
            <h2
              id="skills-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground"
            >
              Skills &amp; Technologies
            </h2>
          </div>
          <p className="font-mono text-xs text-muted-foreground mt-2 sm:mt-0">6 Core Engineering Domains</p>
        </div>

        {/* Tier 1: Primary Specializations (2-Column Highlight for Hierarchy Variation R-14) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          {primaryDomains.map((category) => (
            <div
              key={category.title}
              className="p-6 sm:p-7 rounded-2xl border border-primary/50 bg-card shadow-sm flex flex-col justify-between"
            >
              <div className="mb-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs text-muted-foreground">{category.index}</span>
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded-lg bg-primary text-primary-foreground font-semibold">
                    {category.level}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground">{category.title}</h3>
              </div>

              <ul aria-label={`${category.title} skills`} className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="font-mono text-xs px-3 py-1.5 rounded-lg border border-rule bg-secondary text-foreground font-medium"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Tier 2: Supporting Technical Domains (4-Column Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-10">
          {supportingDomains.map((category) => (
            <div
              key={category.title}
              className="p-5 rounded-2xl border border-rule bg-card flex flex-col justify-between"
            >
              <div className="mb-4">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-mono text-xs text-muted-foreground">{category.index}</span>
                  <span className="font-mono text-xs font-semibold text-primary">{category.level}</span>
                </div>
                <h3 className="text-lg font-bold text-foreground">{category.title}</h3>
              </div>

              <ul aria-label={`${category.title} skills`} className="flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="font-mono text-xs px-2.5 py-1 rounded-lg border border-rule bg-secondary text-foreground font-medium"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Engineering Foundations */}
        <div className="rounded-2xl border border-rule bg-secondary/50 p-6 sm:p-8">
          <div className="pb-4 mb-6 border-b border-rule flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold text-foreground">Foundational Engineering Practices</h3>
            <span className="font-mono text-xs text-muted-foreground">
              Architecture &amp; Delivery Standards
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {expertisePillars.map((pillar) => (
              <div key={pillar.title} className="space-y-1.5">
                <h4 className="text-base font-bold text-foreground">{pillar.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
