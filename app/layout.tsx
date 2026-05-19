import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
})

export const metadata: Metadata = {
  title: 'Veloura | Luxury Fashion',
  description: 'Redefining modern fashion with timeless elegance and sustainable luxury. Discover our curated collection of premium fashion pieces.',
  keywords: ['luxury fashion', 'designer clothing', 'premium fashion', 'sustainable luxury', 'Veloura'],
  authors: [{ name: 'Veloura' }],
  openGraph: {
    title: 'Veloura | Luxury Fashion',
    description: 'Redefining modern fashion with timeless elegance',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${cormorant.variable} font-serif antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
