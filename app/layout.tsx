import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Toaster } from 'sonner'
import { AosInit } from '@/components/AosInit'
import './globals.css'

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: { default: 'CodeNEST | NSHM Durgapur', template: '%s | CodeNEST' },
  description: 'Official Open Source Development Club of NSHM Knowledge Campus, Durgapur. Hackathons, workshops, and open source projects.',
  metadataBase: new URL('https://codenestdgp.nshm.com'),
  openGraph: {
    type: 'website',
    siteName: 'CodeNEST',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="font-sans min-h-full flex flex-col items-stretch">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
        <AosInit />
        <Toaster theme="dark" position="bottom-right" />
      </body>
    </html>
  )
}
