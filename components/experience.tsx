import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from "lucide-react"

export function Experience() {
  const experiences = [
    {
      title: "Frontend Developer",
      company: "Slice.id",
      location: "Jakarta",
      period: "Jan 2024 – March 2025",
      description:
        "Developing user-friendly web applications using Angular. Translating Figma design mockups into responsive interfaces for creator management solution in influencer marketing.",
      technologies: ["Angular", "Java Spring Boot"],
      website: "https://www.slice.id/",
    },
    {
      title: "Full Stack Developer",
      company: "PT Platinumetrix Global Inovasi",
      location: "Jakarta",
      period: "Jan 2020 – Jan 2024",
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
    <section id="experience" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Work Experience</h2>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <CardTitle className="text-xl text-gray-900">{exp.title}</CardTitle>
                    <p className="text-lg font-semibold text-blue-600">{exp.company}</p>
                  </div>
                  <div className="flex flex-col md:items-end mt-2 md:mt-0">
                    <div className="flex items-center gap-1 text-gray-500 text-sm">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-500 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4 leading-relaxed">{exp.description}</p>
                {exp.website && (
                  <p className="text-sm text-blue-600 mb-4">
                    <a href={exp.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      {exp.website}
                    </a>
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
