"use client"
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Code2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/team', label: 'Team' },
  { href: '/events', label: 'Events' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
      <header className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300 h-16',
        scrolled ? 'bg-[#1E1F24]/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      )}>
        <nav className="section-container h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <span className="text-[#6C63FF] font-mono font-black text-xl animate-pulse">&gt;_</span>
            <span>Code<span className="text-[#6C63FF]">NEST</span></span>
          </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm transition-colors duration-200 relative group',
                pathname === link.href
                  ? 'text-[#6C63FF] font-medium'
                  : 'text-[#94a3b8] hover:text-white'
              )}
            >
              {link.label}
              {pathname === link.href && (
                <motion.div
                  layoutId="navbar-active"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#6C63FF] rounded-full"
                />
              )}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <Link
          href="/join"
          className="hidden md:block px-4 py-2 rounded-lg bg-[#6C63FF] hover:bg-violet-600 text-white text-sm font-medium transition-all duration-200 hover:shadow-[0_0_15px_rgba(124,58,237,0.4)]"
        >
          Join Us
        </Link>

        {/* Mobile menu button */}
        <button className="md:hidden text-[#94a3b8]" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#1E1F24] border-b border-white/10"
          >
            <div className="section-container py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setOpen(false)}
                  className="text-sm text-[#94a3b8] hover:text-white transition-colors">
                  {link.label}
                </Link>
              ))}
              <Link href="/join" onClick={() => setOpen(false)}
                className="text-sm font-medium text-[#6C63FF] pt-2 border-t border-white/5">
                Join Us →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
