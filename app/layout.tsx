import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Object Detection',
  description: 'Next.js application with AI object detection using TensorFlow.js',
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
