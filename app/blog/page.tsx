import Link from 'next/link'

export const metadata = {
  title: 'Blog',
  description: 'Technical articles and updates from CodeNEST',
}

export default function BlogPage() {
  const posts = [
    {
      id: 1,
      title: 'Getting Started with Next.js 14 and Tailwind',
      excerpt: 'Learn how to set up a modern frontend stack with the latest version of Next.js App Router.',
      date: 'April 10, 2026',
      author: 'Soumya Chakraborty',
      tags: ['Tutorial', 'React', 'Next.js'],
    },
    {
      id: 2,
      title: 'Why You Should Contribute to Open Source in College',
      excerpt: 'Open source contributions can significantly boost your resume. Here is how you can start.',
      date: 'March 28, 2026',
      author: 'Rahul Roy',
      tags: ['Open Source', 'Career'],
    },
    {
      id: 3,
      title: 'Recap: Code for Change Hackathon 2025',
      excerpt: 'A look back at our biggest hackathon yet, the winners, and the amazing projects built.',
      date: 'February 15, 2026',
      author: 'Aditi Sharma',
      tags: ['Events', 'Hackathon'],
    }
  ]

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="section-container">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">CodeNEST Blog</h1>
        <p className="text-[#94a3b8] text-lg max-w-2xl mb-16">
          Read technical articles, tutorials, and club updates written by our core members and community contributors.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article key={post.id} className="p-8 rounded-2xl bg-[#25262C] border border-white/5 hover:border-white/20 transition-all duration-300 flex flex-col group">
              <div className="flex flex-wrap gap-2 mb-6">
                {post.tags.map((tag) => (
                  <span key={tag} className="px-2 py-1 rounded bg-white/5 text-[#94a3b8] text-xs font-medium group-hover:bg-[#6C63FF]/10 group-hover:text-[#6C63FF] transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
              
              <h2 className="text-2xl font-bold mb-3 group-hover:text-white transition-colors">{post.title}</h2>
              <p className="text-[#94a3b8] text-sm leading-relaxed mb-8 flex-1">
                {post.excerpt}
              </p>
              
              <div className="flex items-center justify-between pt-6 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white">{post.author}</span>
                  <span className="text-xs text-[#475569]">{post.date}</span>
                </div>
                <Link href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white group-hover:bg-[#6C63FF] transition-colors">
                  →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
