import type { Metadata } from 'next'
import { Inter, Oswald } from 'next/font/google'
import './globals.css'
import settings from '@/data/settings.json'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
})

const oswald = Oswald({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-oswald',
  display: 'swap',
})

export const metadata: Metadata = {
  title: settings.metaTitle,
  description: settings.metaDescription,
  openGraph: {
    title: settings.metaTitle,
    description: settings.metaDescription,
    locale: 'ru_RU',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HairSalon',
    name: settings.name,
    description: settings.tagline,
    telephone: settings.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'ул. Строителей, 2',
      addressLocality: 'Усинск',
      addressRegion: 'Республика Коми',
      postalCode: '169710',
      addressCountry: 'RU',
    },
    openingHours: 'Mo-Su 10:00-20:00',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: settings.rating,
      reviewCount: settings.reviewsCount,
    },
    url: settings.twogis,
    sameAs: [settings.vk, settings.telegram, settings.twogis],
  }

  return (
    <html lang="ru" className={`${inter.variable} ${oswald.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-bg-primary text-text-primary antialiased">
        {children}
      </body>
    </html>
  )
}
