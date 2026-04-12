import { Code, Rocket, Globe } from 'lucide-react'

export const metadata = {
  title: 'About Us',
  description: 'About CodeNEST - NSHM Durgapur',
}

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="section-container">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">About Code<span className="text-[#6C63FF]">NEST</span></h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
          {/* Content */}
          <div className="space-y-6 text-[#94a3b8] text-lg leading-relaxed">
            <p>
              CodeNEST is the official Open Source Development Club of NSHM Knowledge Campus, Durgapur. 
              We are a community of student developers, designers, and creators who are passionate about building things that matter.
            </p>
            <p>
              Founded with the vision of bridging the gap between academic learning and industry practices, CodeNEST provides a 
              collaborative environment where students can code together, learn new technologies, and contribute to open source projects.
            </p>
            <p>
              Our activities range from hosting our flagship &quot;Code for Change&quot; hackathons to organizing regular workshops on 
              Web Development, Cloud Computing, AI/ML, and more. We believe in learning by doing and building in public.
            </p>
          </div>

          {/* Pillars */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-[#25262C] border border-white/5 flex gap-4">
              <div className="w-12 h-12 shrink-0 rounded-full bg-[#6C63FF]/10 flex items-center justify-center text-[#6C63FF]">
                <Code size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Learn & Build</h3>
                <p className="text-[#94a3b8] text-sm">We focus on hands-on project-based learning. Members regularly collaborate on building real-world applications.</p>
              </div>
            </div>
            
            <div className="p-6 rounded-2xl bg-[#25262C] border border-white/5 flex gap-4">
              <div className="w-12 h-12 shrink-0 rounded-full bg-[#3DE8CF]/10 flex items-center justify-center text-[#3DE8CF]">
                <Globe size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Open Source</h3>
                <p className="text-[#94a3b8] text-sm">We encourage contributing to open source, writing clean code, and maintaining proper documentation.</p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#25262C] border border-white/5 flex gap-4">
              <div className="w-12 h-12 shrink-0 rounded-full bg-[#FF6F61]/10 flex items-center justify-center text-[#FF6F61]">
                <Rocket size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Launch Events</h3>
                <p className="text-[#94a3b8] text-sm">Organizing hackathons and tech talks that bring the tech ecosystem to our campus.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
