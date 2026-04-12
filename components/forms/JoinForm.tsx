"use client"
import { useState } from 'react'
import { toast } from 'sonner'
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  roll_no: z.string().min(3),
  branch: z.string(),
  year: z.coerce.number().min(1).max(4),
  why_codenest: z.string().min(50, 'Tell us more (min 50 chars)'),
  github_url: z.string().url().optional().or(z.literal('')),
})

export function JoinForm() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData)
    
    // Simulate generic validation + async delay for UI preview
    const parsed = schema.safeParse(data)
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message)
      setLoading(false)
      return
    }

    setTimeout(() => {
      setSubmitted(true)
      toast.success('Application submitted! 🎉')
      setLoading(false)
    }, 1500)
  }

  if (submitted) {
    return (
      <div className="text-center py-16 px-6 bg-[#25262C] border border-white/10 rounded-2xl max-w-xl mx-auto backdrop-blur-sm shadow-[0_0_50px_rgba(124,58,237,0.1)]">
        <p className="text-5xl mb-6">🎉</p>
        <h3 className="text-2xl font-bold mb-4 tracking-tight">Application Received!</h3>
        <p className="text-[#94a3b8] text-lg max-w-sm mx-auto">
          We&apos;ve got your details. The team will review your application and get back to you within 5-7 days.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto bg-[#25262C]/80 border border-white/5 p-8 md:p-10 rounded-2xl backdrop-blur-md">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-[#F4F5FA] mb-2">Name</label>
          <input name="name" required className="w-full px-4 py-3 rounded-xl bg-[#2C2D35] border border-white/10 focus:border-[#6C63FF] text-white placeholder:text-[#475569] text-sm outline-none transition-colors duration-200 focus:ring-1 focus:ring-[#6C63FF]/50 shadow-inner" placeholder="John Doe" />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#F4F5FA] mb-2">Email</label>
          <input name="email" type="email" required className="w-full px-4 py-3 rounded-xl bg-[#2C2D35] border border-white/10 focus:border-[#6C63FF] text-white placeholder:text-[#475569] text-sm outline-none transition-colors duration-200 focus:ring-1 focus:ring-[#6C63FF]/50 shadow-inner" placeholder="john@example.com" />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#F4F5FA] mb-2">Roll No.</label>
          <input name="roll_no" required className="w-full px-4 py-3 rounded-xl bg-[#2C2D35] border border-white/10 focus:border-[#6C63FF] text-white placeholder:text-[#475569] text-sm outline-none transition-colors duration-200 focus:ring-1 focus:ring-[#6C63FF]/50" placeholder="123456" />
        </div>
        <div className="flex gap-4">
          <div className="w-1/2">
            <label className="block text-sm font-medium text-[#F4F5FA] mb-2">Branch</label>
            <input name="branch" required className="w-full px-4 py-3 rounded-xl bg-[#2C2D35] border border-white/10 focus:border-[#6C63FF] text-white placeholder:text-[#475569] text-sm outline-none transition-colors duration-200 focus:ring-1 focus:ring-[#6C63FF]/50" placeholder="CSE" />
          </div>
          <div className="w-1/2">
            <label className="block text-sm font-medium text-[#F4F5FA] mb-2">Year</label>
            <input name="year" type="number" min="1" max="4" required className="w-full px-4 py-3 rounded-xl bg-[#2C2D35] border border-white/10 focus:border-[#6C63FF] text-white placeholder:text-[#475569] text-sm outline-none transition-colors duration-200 focus:ring-1 focus:ring-[#6C63FF]/50" placeholder="1" />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#F4F5FA] mb-2">Why do you want to join CodeNEST?</label>
        <textarea name="why_codenest" required rows={4} className="w-full px-4 py-3 rounded-xl bg-[#2C2D35] border border-white/10 focus:border-[#6C63FF] text-white placeholder:text-[#475569] text-sm outline-none transition-colors duration-200 focus:ring-1 focus:ring-[#6C63FF]/50 resize-vertical shadow-inner" placeholder="Tell us about your technical interests (min 50 chars)..." />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#F4F5FA] mb-2">GitHub URL <span className="text-[#475569] font-normal">(Optional)</span></label>
        <input name="github_url" type="url" className="w-full px-4 py-3 rounded-xl bg-[#2C2D35] border border-white/10 focus:border-[#6C63FF] text-white placeholder:text-[#475569] text-sm outline-none transition-colors duration-200 focus:ring-1 focus:ring-[#6C63FF]/50" placeholder="https://github.com/johndoe" />
      </div>

      <button type="submit" disabled={loading}
        className="w-full py-4 mt-4 rounded-xl shadow-[0_0_20px_rgba(124,58,237,0.2)] bg-[#6C63FF] hover:bg-violet-600 text-white font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_30px_rgba(124,58,237,0.4)] active:scale-95">
        {loading ? 'Submitting Application...' : 'Submit Application'}
      </button>
    </form>
  )
}
