import { ExternalLink } from 'lucide-react'
import { FaGithub as Github } from 'react-icons/fa'

export const metadata = {
  title: 'Projects',
  description: 'Open source projects built by CodeNEST',
}

export default function ProjectsPage() {
  const projects = [
    {
      id: 1,
      title: 'CodeNEST Website',
      description: 'The official website of the club, built from scratch with modern web technologies.',
      tech: ['Next.js', 'Tailwind', 'Framer Motion'],
      github: '#',
      demo: '#',
    },
    {
      id: 2,
      title: 'DevBoard',
      description: 'An open-source task management dashboard for developers with real-time updates.',
      tech: ['React', 'Supabase', 'TypeScript'],
      github: '#',
      demo: '#',
    },
    {
      id: 3,
      title: 'AI Code Reviewer',
      description: 'A GitHub Action that automatically reviews PRs using a local LLM API.',
      tech: ['Python', 'Docker', 'Ollama'],
      github: '#',
      demo: '#',
    }
  ]

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="section-container">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Open Source Projects</h1>
        <p className="text-[#94a3b8] text-lg max-w-2xl mb-16">
          Check out the projects built by our members. We believe in open source and building in public.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="p-8 rounded-2xl bg-[#25262C] border border-white/5 hover:border-white/20 transition-all duration-300 hover:bg-[#2C2D35] flex flex-col group hover:-translate-y-1">
              <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
              <p className="text-[#94a3b8] text-sm leading-relaxed mb-6 flex-1">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-md bg-[#6C63FF]/10 border border-[#6C63FF]/20 text-[#6C63FF] text-xs font-medium">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                <a href={project.github} className="flex items-center gap-2 text-sm text-[#94a3b8] hover:text-white transition-colors">
                  <Github size={16} /> Source Code
                </a>
                <a href={project.demo} className="flex items-center gap-2 text-sm text-[#94a3b8] hover:text-[#3DE8CF] transition-colors ml-auto">
                  <ExternalLink size={16} /> Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
