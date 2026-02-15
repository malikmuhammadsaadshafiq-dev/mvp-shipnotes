import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ShipNotes - AI Changelog Generator',
  description: 'Automatically generate professional release notes from your git history',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}