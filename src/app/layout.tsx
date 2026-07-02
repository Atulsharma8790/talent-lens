import { Suspense } from 'react'
import type { Metadata } from 'next'
import './globals.css'
import { AuthProvider } from '@/context/auth'
import { ThemeProvider } from '@/context/theme'
import { DisclaimerBanner } from '@/components/DisclaimerBanner'
import PortfolioBar from '@/components/PortfolioBar'


export const metadata: Metadata = {
  title: 'TalentLens — AI Hiring Intelligence for Any Role',
  description:
    'Upload a resume or paste a candidate profile and get a structured skill evaluation for any role — Software Engineering, Data Science, Product Management, QA, DevOps, and more. Built by Atul Sharma.',
  keywords: ['candidate evaluation', 'AI resume analysis', 'hiring assessment', 'TalentLens', 'skill evaluation', 'hiring intelligence', 'AI recruiting tool'],
  authors: [{ name: 'Atul Sharma', url: process.env.NEXT_PUBLIC_PORTFOLIO_URL ?? 'https://atulsharma.vercel.app' }],
  openGraph: {
    title: 'TalentLens — AI Hiring Intelligence',
    description: 'AI-powered structured skill evaluation for any role — Software Engineering, Data Science, Product Management, QA, DevOps, and more.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <Suspense fallback={null}><PortfolioBar /></Suspense>
        <ThemeProvider>
          <AuthProvider>
            <DisclaimerBanner />
            {children}
          </AuthProvider>
        </ThemeProvider>
      <Suspense fallback={null}><PortfolioBar /></Suspense></body>
    </html>
  )
}
