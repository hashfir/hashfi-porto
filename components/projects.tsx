import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function Projects() {
  const projects = [
    {
      title: "Closingan.id",
      description:
        "An AI-powered sales and order management platform designed to help businesses close deals faster, reduce returns, and maintain customer loyalty. Automates everything from inventory to customer chat within an integrated AI system.",
      technologies: ["Next.js", "TypeScript", "Supabase", "OpenAI"],
      image: "/closingan.png?height=200&width=400",
      website: "https://closingan.id/",
      featured: true,
    },
    {
      title: "Olchat.ai",
      description:
        "An AI-powered automated customer service designed to help small and medium-sized businesses manage customer interactions efficiently. Features 24/7 AI assistant chat with Indonesian language support.",
      technologies: ["Next.js", "TypeScript", "Supabase", "OpenAI"],
      image: "/Olchat.png?height=200&width=400",
      website: "https://olchat.ai/",
      featured: true,
    },
    {
      title: "Slice.id",
      description:
        "Creator payment platform that simplifies payments, taxes, contracts, and reporting for influencer marketing. Built with Angular and Java Spring Boot.",
      technologies: ["Angular", "Java Spring Boot"],
      image: "/slice.png?height=200&width=400",
      website: "https://www.slice.id/",
      featured: true,
    },
    {
      title: "Ministry of Finance HRIS (Internal Use)",
      description:
        "Comprehensive web dashboard to manage all departments and personnel within the Ministry of Finance. Includes employee promotion tracking, payroll management, and payment processing.",
      technologies: ["Angular"],
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      title: "UOB Wealth Management System (Internal Use)",
      description:
        "Wealth management system for UOB Singapore. Responsible for error tracing, bug fixing, and providing error resolution recommendations for backend components.",
      technologies: ["Java Spring Boot", "JBoss", "Jenkins", "SVN"],
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      title: "LPS Dashboard (Internal Use)",
      description:
        "Web dashboard for Lembaga Penjamin Simpanan (Government Deposit Insurance Corporation) to manage customer funds deposited in banks.",
      technologies: ["Angular", "REST API", "Git"],
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      title: "Danone KPI Dashboard (Internal Use)",
      description:
        "Web and mobile Key Performance Indicator dashboard for Danone. Built both web version with React and mobile version with React Native.",
      technologies: ["React", "React Native", "Node.js"],
      image: "/placeholder.svg?height=200&width=400",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Featured Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`hover:shadow-lg transition-shadow ${project.featured ? "ring-2 ring-blue-500" : ""}`}
            >
              <CardHeader className="p-0">
                <div className="relative">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  {project.featured && <Badge className="absolute top-2 right-2 bg-blue-600">Featured</Badge>}
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="text-xl text-gray-900 mb-3">{project.title}</CardTitle>
                <p className="text-gray-700 mb-4 text-sm leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2">
                  {project.website && (
                    <Button size="sm" asChild>
                      <Link href={project.website} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Visit
                      </Link>
                    </Button>
                  )}
                  <Button size="sm" variant="outline">
                    <Github className="w-4 h-4 mr-1" />
                    Code
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
