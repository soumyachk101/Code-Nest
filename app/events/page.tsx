import { Calendar } from 'lucide-react'

export const metadata = {
  title: 'Events',
  description: 'Upcoming and past events hosted by CodeNEST',
}

export default function EventsPage() {
  const events = [
    {
      id: 1,
      title: 'Code for Change 2.0',
      date: 'April 24, 2026',
      mode: 'Offline',
      type: 'Hackathon',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 2,
      title: 'Intro to Open Source',
      date: 'May 10, 2026',
      mode: 'Online',
      type: 'Workshop',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 3,
      title: 'AI in Web Development',
      date: 'June 5, 2026',
      mode: 'Offline',
      type: 'Tech Talk',
      image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop',
    }
  ]

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="section-container">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Events</h1>
        <p className="text-[#94a3b8] text-lg max-w-2xl mb-16">
          Discover our upcoming hackathons, tech talks, and interactive workshops. Join us to learn new skills and connect with like-minded developers.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div key={event.id} className="group rounded-2xl bg-[#25262C] border border-white/5 overflow-hidden hover:border-[#6C63FF]/50 hover:shadow-[0_0_30px_rgba(124,58,237,0.15)] transition-all duration-300 flex flex-col">
              <div className="h-48 relative overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${event.image})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#25262C] to-transparent opacity-80" />
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#3DE8CF]/10 border border-[#3DE8CF]/20 text-[#3DE8CF] text-xs font-semibold uppercase tracking-wide backdrop-blur-md">
                  {event.type}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold mb-3 group-hover:text-[#6C63FF] transition-colors">{event.title}</h3>
                <div className="flex items-center gap-4 text-sm text-[#94a3b8] mb-6 mt-auto">
                  <span className="flex items-center gap-1.5"><Calendar size={14} /> {event.date}</span>
                  <span>·</span>
                  <span>{event.mode}</span>
                </div>
                <button className="w-full py-2.5 rounded-lg border border-white/10 hover:bg-white text-white hover:text-black font-medium transition-all duration-300 text-sm">
                  Register Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
