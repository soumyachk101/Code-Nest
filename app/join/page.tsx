import { JoinForm } from '@/components/forms/JoinForm'

export const metadata = {
  title: 'Join Us',
  description: 'Apply to join CodeNEST, the official coding club of NSHM Durgapur',
}

export default function JoinPage() {
  return (
    <div className="pt-32 pb-24 relative min-h-screen">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-full h-[500px] bg-gradient-to-b from-[#6C63FF]/10 to-transparent pointer-events-none" />
      <div className="absolute -top-[200px] -right-[200px] w-[600px] h-[600px] rounded-full bg-[#3DE8CF]/5 blur-[120px] pointer-events-none" />
      
      <div className="section-container relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            Become a part of <span className="gradient-text">CodeNEST</span>
          </h1>
          <p className="text-[#94a3b8] text-lg">
            Whether you&apos;re a beginner eager to learn or an experienced developer looking to contribute, 
            there&apos;s a place for you in our community. Fill out the application form below to take your first step.
          </p>
        </div>

        <JoinForm />
      </div>
    </div>
  )
}
