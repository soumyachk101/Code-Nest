"use client"
import { motion, useAnimation, useScroll, useTransform, Variants } from 'framer-motion'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FaGithub as Github } from 'react-icons/fa'

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  // Staggered text variants
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  }

  const item: Variants = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid">
      {/* Cinematic Deep Space Dark Mode already set via globals.css #1E1F24 */}

      {/* Dynamic Light Blob following mouse slightly */}
      <motion.div
        className="absolute top-0 left-0 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-[#6C63FF]/10 to-[#3DE8CF]/10 blur-[100px] pointer-events-none"
        animate={{
          x: mousePosition.x - 400,
          y: mousePosition.y - 400,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 2 }}
      />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#6C63FF]/5 blur-[120px] animate-[glow_4s_ease-in-out_infinite] pointer-events-none" />

      <div className="section-container text-center relative z-10 pt-24 pb-20">
        {/* Cinematically Floating Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: [0, -8, 0] }}
          transition={{
            opacity: { duration: 0.5 },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[#94a3b8] shadow-[0_0_15px_rgba(255,255,255,0.05)] text-sm mb-8 relative"
        >
          <span className="w-2 h-2 rounded-full bg-[#3DE8CF] animate-pulse shadow-[0_0_10px_#3DE8CF]" />
          Open Source Dev Club · NSHM Durgapur
        </motion.div>

        {/* Staggered Cinematic Heading */}
        <motion.h1
          variants={container}
          initial="hidden"
          animate="show"
          className="text-6xl md:text-8xl lg:text-9xl font-black leading-tight mb-6 tracking-tighter"
        >
          <motion.div variants={item} className="inline-block">Where</motion.div>{' '}
          <motion.div variants={item} className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#6C63FF] to-[#3DE8CF] drop-shadow-[0_0_20px_rgba(124,58,237,0.3)]">Code</motion.div>
          <br />
          <motion.div variants={item} className="inline-block">Meets Impact</motion.div>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="text-[#94a3b8] text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium"
        >
          CodeNEST is the official coding club of NSHM Knowledge Campus, Durgapur.
          We build, learn, and contribute to open source together.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/join"
            className="flex items-center gap-2 px-8 py-4 rounded-lg bg-[#6C63FF] hover:bg-violet-600 text-white font-semibold transition-all duration-300 hover:shadow-[0_0_30px_rgba(124,58,237,0.6)] group active:scale-95 border border-white/10"
          >
            Join CodeNEST
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a href="https://github.com/CodeNEST-NSHM" target="_blank"
            className="flex items-center gap-2 px-8 py-4 rounded-lg bg-[#25262C] hover:bg-[#2C2D35] border border-white/10 hover:border-white/20 text-[#94a3b8] hover:text-white font-medium transition-all duration-300 backdrop-blur-md active:scale-95"
          >
            <Github size={18} /> GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
