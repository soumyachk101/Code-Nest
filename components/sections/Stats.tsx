"use client"
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

// Simple counter component with framer-motion approach
function Counter({ value, label, delay }: { value: number; label: string; delay: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;
    
    // a basic interval based counter for visual effect
    const incrementTime = (2000 / end); // 2s duration
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);
    
    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      className="group relative overflow-hidden flex flex-col items-center justify-center p-8 bg-[#25262C]/80 hover:bg-[#2C2D35]/90 border border-white/10 hover:border-[#6C63FF]/50 rounded-3xl backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] transition-all duration-500"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF]/0 via-transparent to-[#3DE8CF]/0 group-hover:from-[#6C63FF]/20 group-hover:to-[#3DE8CF]/20 transition-all duration-500" />
      <div className="relative z-10 text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 mb-3 tracking-tighter drop-shadow-md">
        {count}+
      </div>
      <div className="relative z-10 text-[#94a3b8] text-sm md:text-base font-semibold uppercase tracking-widest group-hover:text-white transition-colors duration-300">
        {label}
      </div>
    </motion.div>
  )
}

export function Stats() {
  const stats = [
    { label: 'Active Members', value: 154 },
    { label: 'Projects Built', value: 20 },
    { label: 'Hackathons Hosted', value: 3 },
    { label: 'Workshops Conducted', value: 15 },
  ]

  return (
    <section className="py-20 relative z-10 border-t border-white/5 bg-transparent">
      <div className="section-container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <Counter key={stat.label} value={stat.value} label={stat.label} delay={i * 0.15} />
          ))}
        </div>
      </div>
    </section>
  )
}
