import { GraduationCap } from "lucide-react"

export function About() {
  const milestones = [
    { value: "6+ Years", label: "Engineering Experience" },
    { value: "9 Systems", label: "Production Deployments" },
    { value: "Full Stack", label: "Web & Mobile PWA" },
    { value: "M.SIT", label: "Master's Degree" },
  ]

  const education = [
    {
      degree: "Master of Information Technology (M.SIT)",
      institution: "President University, Indonesia",
      period: "August 2021 - June 2024",
    },
    {
      degree: "Bachelor of Science (B.Sc) in Information Technology",
      institution: "President University, Indonesia",
      period: "September 2014 - August 2018",
    },
  ]

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-rule bg-secondary/40 py-10 md:py-16 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 mb-10 border-b border-rule">
          <div>
            <p className="font-mono text-xs font-semibold text-primary mb-2">01 / Profile &amp; Academic Background</p>
            <h2 id="about-heading" className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
              About Hashfi Ronaldi
            </h2>
          </div>
          <p className="font-mono text-xs text-muted-foreground mt-2 sm:mt-0">
            President University Alumni (B.Sc &amp; M.SIT)
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Narrative & Career Figures */}
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-2xl border border-rule bg-card p-6 sm:p-8 space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">Engineering Focus</h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                Over the past 6 years, I have engineered production web applications, mobile Progressive Web Apps
                (PWAs), and internal enterprise dashboards across banking, government ministries, creator economy
                platforms, and FMCG operations.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                I currently serve as a <strong className="text-foreground font-semibold">Frontend Engineer at Bank Mandiri</strong>,
                building and scaling embedded PWAs (<strong className="text-foreground font-semibold">Livin&apos; Auto</strong> and{" "}
                <strong className="text-foreground font-semibold">Livin&apos; Food</strong>) inside the{" "}
                <strong className="text-foreground font-semibold">Livin&apos; by Mandiri</strong> super app, while also
                developing automated sales and customer support systems such as{" "}
                <strong className="text-foreground font-semibold">Closingan.id</strong> and{" "}
                <strong className="text-foreground font-semibold">Olchat.ai</strong>.
              </p>
            </div>

            <dl
              aria-label="Career summary figures"
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
            >
              {milestones.map((item) => (
                <div
                  key={item.value}
                  className="rounded-2xl border border-rule bg-card p-4 sm:p-5 flex flex-col justify-between"
                >
                  <dt className="font-mono text-xs text-muted-foreground mt-1.5">{item.label}</dt>
                  <dd className="text-xl sm:text-2xl font-bold tracking-tight text-foreground order-first">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Academic Record */}
          <div className="lg:col-span-5 rounded-2xl border border-rule bg-card p-6 sm:p-8">
            <div className="flex items-center gap-2.5 pb-4 mb-6 border-b border-rule">
              <GraduationCap className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">Education</h3>
            </div>
            <div className="space-y-5">
              {education.map((entry) => (
                <div
                  key={entry.degree}
                  className="rounded-xl border border-rule bg-secondary/50 p-4 sm:p-5 space-y-1.5"
                >
                  <p className="font-mono text-xs font-semibold text-primary">{entry.period}</p>
                  <h4 className="text-base font-bold text-foreground">{entry.degree}</h4>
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
