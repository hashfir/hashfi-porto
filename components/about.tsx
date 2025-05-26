import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Award, Code, Users } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">About Me</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Professional Journey</h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              With over 5 years of experience in software development, I've had the privilege of working on diverse
              projects ranging from government systems to AI-powered customer service platforms. My expertise spans
              across frontend and backend technologies, with a strong focus on creating user-centric solutions.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Currently, I'm working as a Frontend Developer at Slice.id, developing creator management solutions for
              influencer marketing, while also building Olchat.ai, an AI-powered customer service platform for SMEs.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-6 text-center">
                <Code className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-900">5+ Years</h4>
                <p className="text-sm text-gray-600">Experience</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-900">8+ Projects</h4>
                <p className="text-sm text-gray-600">Completed</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Award className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-900">Full Stack</h4>
                <p className="text-sm text-gray-600">Developer</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <GraduationCap className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-900">M.SIT</h4>
                <p className="text-sm text-gray-600">Degree</p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="bg-white rounded-lg p-8 shadow-sm">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">Education</h3>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <h4 className="font-semibold text-gray-900">Master of Information Technology (M.SIT)</h4>
              <p className="text-gray-600">President University, Indonesia</p>
              <p className="text-sm text-gray-500">August 2021 – June 2024</p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <h4 className="font-semibold text-gray-900">Bachelor of Science (B.Sc) - Information Technology</h4>
              <p className="text-gray-600">President University, Indonesia</p>
              <p className="text-sm text-gray-500">September 2014 – August 2018</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
