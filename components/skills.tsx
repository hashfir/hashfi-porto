export function Skills() {
  const skillCategories = [
    {
      index: "04.1",
      title: "Frontend Development",
      skills: ["HTML", "CSS/Bootstrap", "JavaScript", "TypeScript", "React", "Angular", "Next.js"],
      level: "Intermediate to Advanced",
    },
    {
      index: "04.2",
      title: "Backend Development",
      skills: ["Node.js", "Java Spring Boot", "Golang", "Python", "PHP", "REST API"],
      level: "Intermediate",
    },
    {
      index: "04.3",
      title: "Database",
      skills: ["MySQL", "PostgreSQL", "Supabase"],
      level: "Basic to Intermediate",
    },
    {
      index: "04.4",
      title: "Mobile Development",
      skills: ["React Native", "Android Development"],
      level: "Intermediate",
    },
    {
      index: "04.5",
      title: "Cloud & AI",
      skills: ["OpenAI", "Supabase", "Basic Deployment"],
      level: "Basic to Intermediate",
    },
    {
      index: "04.6",
      title: "Development Tools",
      skills: ["Git", "Jenkins", "SVN", "JBoss", "Version Control"],
      level: "Intermediate",
    },
  ]

  const expertisePillars = [
    {
      title: "Programming Paradigms",
      description: "Procedural Programming, Object-Oriented Programming (OOP)",
    },
    {
      title: "Development Practices",
      description: "Version Control (Git), Agile Development, Code Review",
    },
    {
      title: "Deployment",
      description: "Basic Deployment Process, CI/CD, Cloud Platforms",
    },
  ]

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-rule bg-card/50 py-12 md:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-6 mb-10 border-b border-rule">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary mb-2">
              04 / Technical Specification Matrix
            </p>
            <h2 id="skills-heading" className="font-serif text-3xl sm:text-4xl font-normal text-foreground">
              Skills &amp; Technologies
            </h2>
          </div>
          <p className="font-mono text-xs text-muted-foreground mt-2 sm:mt-0">6 Core Domains</p>
        </div>

        {/* 6-Cell Architectural Capability Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-rule bg-background mb-12">
          {skillCategories.map((category) => (
            <div key={category.title} className="p-6 border-r border-b border-rule flex flex-col justify-between">
              <div className="mb-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs text-muted-foreground">{category.index}</span>
                  <span className="font-mono text-xs text-primary">{category.level}</span>
                </div>
                <h3 className="font-serif text-xl font-normal text-foreground">{category.title}</h3>
              </div>

              <ul aria-label={`${category.title} skills`} className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="font-mono text-xs px-2.5 py-1 border border-rule bg-card text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Programming Expertise Ledger */}
        <div className="border border-rule bg-background p-6 sm:p-8">
          <div className="pb-4 mb-6 border-b border-rule flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h3 className="font-serif text-2xl font-normal text-foreground">Programming Expertise</h3>
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
              Foundational Engineering Practices
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {expertisePillars.map((pillar) => (
              <div key={pillar.title} className="space-y-1.5">
                <h4 className="text-base font-semibold text-foreground">{pillar.title}</h4>
                <p className="text-sm text-foreground/90 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
