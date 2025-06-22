import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Iyarkai Arisi',
  description: 'Experience the authentic flavor of traditionally processed rice. We preserve age-old methods to bring you the finest quality rice with unmatched taste and nutrition.',
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
    <head>
    <link rel="icon" href="favicon.ico" sizes="any" />
    </head>
      <body>{children}</body>
    </html>
  )
}
