import Link from 'next/link'
import { Code2, Mail } from 'lucide-react'
import { FaGithub as Github, FaLinkedin as Linkedin, FaInstagram as Instagram } from 'react-icons/fa'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#1E1F24] pt-16 pb-8 mt-20">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <Code2 className="text-[#6C63FF]" size={26} />
              <span>Code<span className="text-[#6C63FF]">NEST</span></span>
            </Link>
            <p className="text-[#94a3b8] text-sm mb-6 max-w-sm">
              Official Open Source Development Club of NSHM Knowledge Campus, Durgapur. Where code meets impact.
            </p>
            <div className="flex items-center gap-4 text-[#94a3b8]">
              <a href="#" className="hover:text-white transition-colors" aria-label="GitHub"><Github size={20} /></a>
              <a href="#" className="hover:text-white transition-colors" aria-label="LinkedIn"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-white transition-colors" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="mailto:codenestdgp@gmail.com" className="hover:text-white transition-colors" aria-label="Email"><Mail size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Explore</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-sm text-[#94a3b8] hover:text-[#6C63FF] transition-colors">About Us</Link></li>
              <li><Link href="/events" className="text-sm text-[#94a3b8] hover:text-[#6C63FF] transition-colors">Events</Link></li>
              <li><Link href="/projects" className="text-sm text-[#94a3b8] hover:text-[#6C63FF] transition-colors">Projects</Link></li>
              <li><Link href="/blog" className="text-sm text-[#94a3b8] hover:text-[#6C63FF] transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-semibold text-white mb-4">Community</h3>
            <ul className="space-y-3">
              <li><Link href="/team" className="text-sm text-[#94a3b8] hover:text-[#6C63FF] transition-colors">Our Team</Link></li>
              <li><Link href="/hackathon" className="text-sm text-[#94a3b8] hover:text-[#6C63FF] transition-colors">Hackathons</Link></li>
              <li><Link href="/join" className="text-sm text-[#94a3b8] hover:text-[#6C63FF] transition-colors">Join the Club</Link></li>
              <li><Link href="/contact" className="text-sm text-[#94a3b8] hover:text-[#6C63FF] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Location */}
          <div>
            <h3 className="font-semibold text-white mb-4">Location</h3>
            <p className="text-sm text-[#94a3b8] leading-relaxed">
              NSHM Knowledge Campus<br />
              Arrah, Shibtala Via Muchipara<br />
              Durgapur, West Bengal 713212
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#475569]">
            © {new Date().getFullYear()} CodeNEST NSHM Durgapur. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-xs text-[#475569] hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="text-xs text-[#475569] hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
