import { Hero } from '@/components/sections/Hero'
import { Stats } from '@/components/sections/Stats'
import { Calendar, Code, Users } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      
      {/* Featured Section */}
      <section className="py-24 bg-[#1E1F24]">
        <div className="section-container" data-aos="fade-up">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">What We Do</h2>
              <p className="text-[#94a3b8] max-w-xl text-lg">
                We empower students to learn, build, and grow through hands-on technical experience.
              </p>
            </div>
            <Link href="/about" className="text-[#6C63FF] hover:text-[#3DE8CF] font-medium transition-colors flex items-center gap-2">
              Learn more about us <span>→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature Cards */}
            <div data-aos="fade-up" data-aos-delay="100" className="rounded-xl bg-[#25262C] border border-white/5 p-8 hover:border-white/20 transition-all duration-300 group hover:-translate-y-1 hover:bg-[#2C2D35]">
              <div className="w-12 h-12 rounded-lg bg-[#6C63FF]/10 flex items-center justify-center text-[#6C63FF] mb-6 group-hover:scale-110 transition-transform">
                <Code size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Open Source</h3>
              <p className="text-[#94a3b8] leading-relaxed">
                Contribute to real-world open source projects, learn version control, and collaborate with developers globally.
              </p>
            </div>

            <div data-aos="fade-up" data-aos-delay="200" className="rounded-xl bg-[#25262C] border border-white/5 p-8 hover:border-white/20 transition-all duration-300 group hover:-translate-y-1 hover:bg-[#2C2D35]">
              <div className="w-12 h-12 rounded-lg bg-[#3DE8CF]/10 flex items-center justify-center text-[#3DE8CF] mb-6 group-hover:scale-110 transition-transform">
                <Calendar size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Hackathons</h3>
              <p className="text-[#94a3b8] leading-relaxed">
                Participate in intensive 24-hour coding sprints to prototype innovative solutions to modern problems.
              </p>
            </div>

            <div data-aos="fade-up" data-aos-delay="300" className="rounded-xl bg-[#25262C] border border-white/5 p-8 hover:border-white/20 transition-all duration-300 group hover:-translate-y-1 hover:bg-[#2C2D35]">
              <div className="w-12 h-12 rounded-lg bg-[#FF6F61]/10 flex items-center justify-center text-[#FF6F61] mb-6 group-hover:scale-110 transition-transform">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Workshops</h3>
              <p className="text-[#94a3b8] leading-relaxed">
                Regular tech talks and hands-on sessions covering Web Dev, AI/ML, Cloud, and emerging technologies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Event Preview */}
      <section className="py-24 bg-[#25262C] relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-[400px] -mt-[400px] w-[800px] h-[800px] rounded-full bg-[#3DE8CF]/5 blur-[100px] pointer-events-none" />
        
        <div className="section-container relative z-10" data-aos="zoom-in">
          <div className="relative rounded-2xl p-px bg-gradient-to-br from-[#6C63FF]/50 to-[#3DE8CF]/50 hover:shadow-[0_0_40px_rgba(124,58,237,0.15)] transition-all duration-500">
            <div className="rounded-2xl bg-[#1E1F24] flex flex-col md:flex-row overflow-hidden">
              <div className="md:w-1/2 p-10 md:p-14 flex flex-col justify-center">
                <span className="px-3 py-1 rounded-full bg-[#3DE8CF]/10 border border-[#3DE8CF]/20 text-[#3DE8CF] text-xs font-semibold uppercase tracking-wide w-max mb-6">
                  Upcoming Hackathon
                </span>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Code for Change 2.0</h2>
                <p className="text-[#94a3b8] mb-8 text-lg">
                  Join us for our flagship 24-hour hackathon. Build solutions that matter. Prizes worth ₹50,000 to be won.
                </p>
                <div className="flex items-center gap-4 text-sm text-[#94a3b8] mb-10">
                  <span className="flex items-center gap-2"><Calendar size={16} /> April 24, 2026</span>
                  <span>·</span>
                  <span>NSHM Durgapur</span>
                </div>
                <Link href="/hackathon" className="self-start px-6 py-3 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition-colors">
                  Register Now
                </Link>
              </div>
              <div className="md:w-1/2 bg-[url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1740&auto=format&fit=crop')] bg-cover bg-center min-h-[300px] md:min-h-full border-l border-white/10" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
