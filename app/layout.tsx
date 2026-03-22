import type { Metadata } from 'next'
import { Inter, DM_Serif_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  variable: '--font-dm-serif',
  weight: '400',
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: 'Céleste Events | Luxury Wedding & Event Design — Dubai',
  description: 'Céleste Events — Dubai\'s premier luxury event design studio. Weddings, corporate galas, brand launches, and bespoke experiences crafted to perfection.',
  keywords: 'luxury events Dubai, wedding planner Dubai, event design UAE, corporate events Dubai, brand launch Dubai, luxury wedding Dubai, event production Dubai',
  authors: [{ name: 'Céleste Events' }],
  robots: 'index, follow',
  alternates: {
    canonical: 'https://celeste-events.vercel.app',
  },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: 'https://celeste-events.vercel.app',
    title: 'Céleste Events | Luxury Wedding & Event Design — Dubai',
    description: 'Bespoke weddings, corporate galas, and brand experiences. Dubai\'s most sought-after event design studio.',
    siteName: 'Céleste Events',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Céleste Events luxury wedding setup in Dubai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Céleste Events | Luxury Event Design Dubai',
    description: 'Bespoke weddings, corporate galas, and brand experiences crafted to perfection.',
    images: ['https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&q=80'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-PLACEHOLDER"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-PLACEHOLDER');`,
          }}
        />
      </head>
      <body className={`${inter.variable} ${dmSerif.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
