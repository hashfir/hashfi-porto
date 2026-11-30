export function About() {
  const milestones = [
    { value: "6+ Years", label: "Experience" },
    { value: "10+ Projects", label: "Completed" },
    { value: "Full Stack", label: "Developer" },
    { value: "M.SIT", label: "Degree" },
  ]

  const education = [
    {
      degree: "Master of Information Technology (M.SIT)",
      institution: "President University, Indonesia",
      period: "August 2021 - June 2024",
    },
    {
      degree: "Bachelor of Science (B.Sc) - Information Technology",
      institution: "President University, Indonesia",
      period: "September 2014 - August 2018",
    },
  ]

  return (
    <section id="about" aria-labelledby="about-heading" className="border-b border-rule py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-6 mb-10 border-b border-rule">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary mb-2">01 / Profile &amp; Academic Record</p>
            <h2 id="about-heading" className="font-serif text-3xl sm:text-4xl font-normal text-foreground">
              About Me
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Narrative & Key Milestones */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h3 className="font-serif text-2xl font-normal text-foreground mb-4">Professional Journey</h3>
              <p className="text-foreground/90 mb-4 leading-relaxed">
                With over 5 years of experience in software development, I&apos;ve had the privilege of working on
                diverse projects ranging from government systems to AI-powered customer service platforms. My expertise
                spans across frontend and backend technologies, with a strong focus on creating user-centric solutions.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                Currently, I&apos;m working as a Frontend Engineer at Bank Mandiri, building and scaling embedded
                Progressive Web Apps (Livin&apos; Auto and Livin&apos; Food) inside the Livin&apos; by Mandiri super app,
                while also developing AI-powered business platforms such as Closingan.id and Olchat.ai.
              </p>
            </div>

            <dl
              aria-label="Career summary figures"
              className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-rule bg-card"
            >
              {milestones.map((item) => (
                <div key={item.value} className="p-4 sm:p-5 border-r border-b border-rule">
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground mt-1">{item.label}</dt>
                  <dd className="font-serif text-2xl font-normal text-foreground order-first">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Academic Ledger */}
          <div className="lg:col-span-5 border border-rule bg-card p-6 sm:p-8">
            <h3 className="font-serif text-2xl font-normal text-foreground pb-4 mb-6 border-b border-rule">
              Education
            </h3>
            <div className="divide-y divide-rule">
              {education.map((entry, idx) => (
                <div key={entry.degree} className={idx === 0 ? "pb-5" : "pt-5"}>
                  <p className="font-mono text-xs text-primary mb-1.5">{entry.period}</p>
                  <h4 className="text-base font-semibold text-foreground mb-1">{entry.degree}</h4>
                  <p className="text-sm text-muted-foreground">{entry.institution}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
