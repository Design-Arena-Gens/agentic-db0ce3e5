import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ClipGenius AI - Free AI Video Clipping Tool',
  description: 'Transform your long videos into viral short clips with AI. Free forever, no watermarks, unlimited exports.',
  keywords: 'AI video editor, video clipping, short form content, viral clips, video repurposing',
  openGraph: {
    title: 'ClipGenius AI - Free AI Video Clipping Tool',
    description: 'Transform your long videos into viral short clips with AI. Free forever.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: 'Inter, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
