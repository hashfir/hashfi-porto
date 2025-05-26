import Link from "next/link"
import { Github, Linkedin, Mail, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Hashfi Ronaldi</h3>
            <p className="text-gray-400 mb-4">
              Full Stack Developer passionate about creating innovative solutions and helping businesses grow through
              technology.
            </p>
            <div className="flex space-x-4">
              <Link href="mailto:hashfironaldi@gmail.com" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link href="#about" className="block text-gray-400 hover:text-white transition-colors">
                About
              </Link>
              <Link href="#experience" className="block text-gray-400 hover:text-white transition-colors">
                Experience
              </Link>
              <Link href="#projects" className="block text-gray-400 hover:text-white transition-colors">
                Projects
              </Link>
              <Link href="#skills" className="block text-gray-400 hover:text-white transition-colors">
                Skills
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Current Work</h4>
            <div className="space-y-2">
              <Link
                href="https://www.slice.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Slice.id
              </Link>
              <Link
                href="https://olchat.ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Olchat.ai
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500" /> by Hashfi Ronaldi
          </p>
        </div>
      </div>
    </footer>
  )
}
