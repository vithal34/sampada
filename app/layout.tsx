import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { CartProvider } from '@/context/CartContext'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Heritage Carpets | Woven by Hand. Preserved by Time.',
  description: 'Luxury hand-woven Indian heritage carpets. Centuries-old craftsmanship, natural dyes, and artisanal excellence.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-ivory-cream text-indigo-deep">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  )
}

