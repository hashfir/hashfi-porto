import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          {/* <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
            HR
          </div> */}
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">Hashfi Ronaldi</h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-6">Full Stack Developer & Software Engineer</p>
          <div className="flex items-center justify-center gap-4 text-gray-500 mb-8">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>Cikarang, Jawa Barat, Indonesia</span>
            </div>
            <div className="flex items-center gap-1">
              <Phone className="w-4 h-4" />
              <span>+628975418334</span>
            </div>
          </div>
        </div>

        <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
          Proactive and results-driven software engineer with over 5 years of experience in developing tailored web and
          mobile applications. Proficient in JavaScript, React, Angular, and Node.js. Specialized in transforming data
          for data-driven decision-making and creating high-impact solutions.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Button asChild size="lg">
            <Link href="#projects">View My Work</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="#contact">Get In Touch</Link>
          </Button>
        </div>

        <div className="flex justify-center gap-6">
          <Link href="mailto:hashfironaldi@gmail.com" className="text-gray-600 hover:text-blue-600 transition-colors">
            <Mail className="w-6 h-6" />
          </Link>
          <Link href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
            <Github className="w-6 h-6" />
          </Link>
          <Link href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
            <Linkedin className="w-6 h-6" />
          </Link>
        </div>
      </div>
    </section>
  )
}
