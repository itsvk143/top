import './globals.css'
import { Playfair_Display, Poppins } from 'next/font/google'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata = {
  title: 'Twist on Pave - Top Caterers | Khandagiri, Bhubaneswar',
  description: "Twist on Pave Top Caterers — Bhubaneswar's premier catering service for weddings, birthday parties, corporate events & outdoor catering. 15+ years experience, 500+ events. FSSAI certified.",
  keywords: 'caterers bhubaneswar, wedding catering, top caterers khandagiri, twist on pave, outdoor catering, corporate catering',
  openGraph: {
    title: 'Twist on Pave - Top Caterers | Khandagiri, Bhubaneswar',
    description: "Bhubaneswar's premier catering service for weddings, parties & corporate events. 15+ years experience. FSSAI certified. Call 8328808400.",
    type: 'website',
    siteName: 'Twist on Pave Top Caterers',
    url: 'https://top-roan-nine.vercel.app',
    images: [
      {
        url: '/catering_hero.png',
        width: 1200,
        height: 630,
        alt: 'Twist on Pave Top Caterers - Bhubaneswar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Twist on Pave - Top Caterers | Khandagiri, Bhubaneswar',
    description: "Bhubaneswar's premier catering service for weddings, parties & corporate events.",
    images: ['/catering_hero.png'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  )
}