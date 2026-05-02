import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Interview Bias Detector — Detect Unconscious Bias in Hiring',
  description: 'AI-powered tool that analyzes interview questions and notes for biased language, suggests neutral alternatives, and tracks diversity metrics for HR managers and founders.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="896084f9-4c39-4730-8b3b-37590bbbb8ed"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
