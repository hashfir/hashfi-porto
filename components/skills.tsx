import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Database, Globe, Smartphone, Cloud, GitBranch } from "lucide-react"

export function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Globe className="w-6 h-6" />,
      skills: ["HTML", "CSS/Bootstrap", "JavaScript", "TypeScript", "React", "Angular", "Next.js"],
      level: "Intermediate to Advanced",
    },
    {
      title: "Backend Development",
      icon: <Code className="w-6 h-6" />,
      skills: ["Node.js", "Java Spring Boot", "Golang", "Python", "PHP", "REST API"],
      level: "Intermediate",
    },
    {
      title: "Database",
      icon: <Database className="w-6 h-6" />,
      skills: ["MySQL", "PostgreSQL", "Supabase"],
      level: "Basic to Intermediate",
    },
    {
      title: "Mobile Development",
      icon: <Smartphone className="w-6 h-6" />,
      skills: ["React Native", "Android Development"],
      level: "Intermediate",
    },
    {
      title: "Cloud & AI",
      icon: <Cloud className="w-6 h-6" />,
      skills: ["OpenAI", "Supabase", "Basic Deployment"],
      level: "Basic to Intermediate",
    },
    {
      title: "Development Tools",
      icon: <GitBranch className="w-6 h-6" />,
      skills: ["Git", "Jenkins", "SVN", "JBoss", "Version Control"],
      level: "Intermediate",
    },
  ]

  return (
    <section id="skills" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Skills & Technologies</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="text-blue-600">{category.icon}</div>
                  {category.title}
                </CardTitle>
                <p className="text-sm text-gray-600">{category.level}</p>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge key={skillIndex} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-8">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4 text-center">Programming Expertise</h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Programming Paradigms</h4>
              <p className="text-gray-700 text-sm">Procedural Programming, Object-Oriented Programming (OOP)</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Development Practices</h4>
              <p className="text-gray-700 text-sm">Version Control (Git), Agile Development, Code Review</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Deployment</h4>
              <p className="text-gray-700 text-sm">Basic Deployment Process, CI/CD, Cloud Platforms</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
