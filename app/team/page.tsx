import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa'

export const metadata = {
  title: 'Our Team',
  description: 'Meet the people building CodeNEST',
}

export default function TeamPage() {
  const team = [
    {
      name: 'Soumya Chakraborty',
      role: 'Lead Developer',
      year: '3rd Year',
      github: '#',
      linkedin: '#',
      image: 'https://api.dicebear.com/8.x/avataaars/svg?seed=Soumya&backgroundColor=7c3aed',
    },
    {
      name: 'Aditi Sharma',
      role: 'UI/UX Lead',
      year: '3rd Year',
      github: '#',
      linkedin: '#',
      image: 'https://api.dicebear.com/8.x/avataaars/svg?seed=Aditi&backgroundColor=06b6d4',
    },
    {
      name: 'Rahul Roy',
      role: 'Events Coordinator',
      year: '2nd Year',
      github: '#',
      linkedin: '#',
      image: 'https://api.dicebear.com/8.x/avataaars/svg?seed=Rahul&backgroundColor=10b981',
    },
    {
      name: 'Sneha Das',
      role: 'Community Manager',
      year: '2nd Year',
      github: '#',
      linkedin: '#',
      image: 'https://api.dicebear.com/8.x/avataaars/svg?seed=Sneha&backgroundColor=f59e0b',
    }
  ]

  return (
    <div className="pt-32 pb-24 min-h-screen relative">
      <div className="absolute top-1/2 left-0 w-full h-[300px] bg-[#6C63FF]/5 blur-[100px] pointer-events-none -translate-y-1/2" />
      
      <div className="section-container relative z-10">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Our Team</h1>
          <p className="text-[#94a3b8] text-lg mb-16">
            We are a group of passionate developers, designers, and creators working together to build a strong tech community at NSHM Durgapur.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div key={member.name} className="group p-6 rounded-2xl bg-[#25262C]/80 border border-white/5 hover:border-white/20 transition-all duration-300 hover:bg-[#2C2D35] flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden mb-4 bg-[#2C2D35] border-4 border-[#1E1F24] group-hover:border-[#6C63FF] transition-colors duration-300 p-1">
                <img src={member.image} alt={member.name} className="w-full h-full rounded-full object-cover bg-white" />
              </div>
              <h3 className="text-lg font-bold mb-1">{member.name}</h3>
              <p className="text-sm font-medium text-[#6C63FF] mb-1">{member.role}</p>
              <p className="text-xs text-[#475569] mb-4">{member.year}</p>
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/5 w-full justify-center">
                <a href={member.github} className="p-2 rounded-full bg-[#2C2D35] text-[#94a3b8] hover:text-white hover:bg-[#6C63FF] transition-colors">
                  <Github size={16} />
                </a>
                <a href={member.linkedin} className="p-2 rounded-full bg-[#2C2D35] text-[#94a3b8] hover:text-white hover:bg-[#3DE8CF] transition-colors">
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
