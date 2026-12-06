import type { Metadata } from 'next'
import { Inter, Oswald, Cormorant_Garamond, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import SmoothScroll from './components/SmoothScroll'
import { MotionProvider } from './components/MotionContext'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-oswald',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Prathamesh Tikone — Automation, Robotics & Embedded Systems Engineer',
  description:
    'Official portfolio of Prathamesh Tikone (praxxz) — Computer Engineering (Automation & Robotics Minor) at VPM\'s COE, Thane. Builder of Fire Ends Here, SentinelX, ScreamNet & Rank 28 at India Automation Games 2026.',
  keywords: [
    'Prathamesh',
    'Prathamesh Tikone',
    'Prathamesh Tikone Portfolio',
    'Prathamesh Tikone Resume',
    'Prathamesh Tikone Thane',
    'Prathamesh Tikone VPM',
    'praxxz',
    'Industrial Automation',
    'Robotics',
    'Embedded Systems',
    'IoT',
    'ESP32',
    'Arduino',
    'PLC',
    'LabVIEW',
    'India Automation Games 2026',
    'Fire Ends Here',
    'SentinelX',
    'ScreamNet',
  ],
  authors: [{ name: 'Prathamesh Tikone', url: 'https://www.prathameshtikone.me' }],
  creator: 'Prathamesh Tikone',
  publisher: 'Prathamesh Tikone',
  metadataBase: new URL('https://www.prathameshtikone.me'),
  alternates: {
    canonical: 'https://www.prathameshtikone.me/',
  },
  icons: {
    icon: [
      { url: '/icon.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/icon.png', sizes: '96x96', type: 'image/png' }],
  },
  openGraph: {
    title: 'Prathamesh Tikone — Automation, Robotics & Embedded Systems Engineer',
    description:
      'Official portfolio of Prathamesh Tikone — Embedded & IoT systems, Industrial Automation, Robotics, and Full-Stack Engineering. Ranked 28th at India Automation Games 2026.',
    url: 'https://www.prathameshtikone.me',
    siteName: 'Prathamesh Tikone',
    images: [
      {
        url: '/images/photo.jpg',
        width: 1024,
        height: 1024,
        alt: 'Prathamesh Tikone — Automation, Robotics & Embedded Systems Engineer',
      },
    ],
    locale: 'en_IN',
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prathamesh Tikone — Automation, Robotics & Embedded Systems Engineer',
    description:
      'Official portfolio of Prathamesh Tikone — Embedded & IoT systems, Industrial Automation & Robotics. Ranked 28th at India Automation Games 2026.',
    images: ['/images/photo.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${oswald.variable} ${cormorant.variable} ${jetbrains.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'WebSite',
                  '@id': 'https://www.prathameshtikone.me/#website',
                  url: 'https://www.prathameshtikone.me/',
                  name: 'Prathamesh Tikone',
                  alternateName: 'Prathamesh Tikone Portfolio',
                  description: 'Official portfolio of Prathamesh Tikone — Automation, Robotics & Embedded Systems Engineer.',
                  publisher: { '@id': 'https://www.prathameshtikone.me/#person' },
                },
                {
                  '@type': 'Person',
                  '@id': 'https://www.prathameshtikone.me/#person',
                  name: 'Prathamesh Tikone',
                  alternateName: ['Prathamesh', 'praxxz'],
                  url: 'https://www.prathameshtikone.me/',
                  image: 'https://www.prathameshtikone.me/images/photo.jpg',
                  jobTitle: 'Industrial Automation, Robotics & Embedded Systems Engineer',
                  affiliation: {
                    '@type': 'CollegeOrUniversity',
                    name: "VPM's College of Engineering, Thane",
                  },
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Thane',
                    addressRegion: 'Maharashtra',
                    addressCountry: 'India',
                  },
                  award: [
                    'Rank 28th at India Automation Games 2026 (ISA Maharashtra Section)',
                    '1st Prize (College Level) — Fire Ends Here Arduino Fire Extinguisher Vehicle',
                  ],
                  sameAs: [
                    'https://github.com/praxxz',
                    'https://linkedin.com/in/prathamesh-tikone',
                  ],
                  knowsAbout: [
                    'Industrial Automation',
                    'Robotics',
                    'Embedded Systems',
                    'IoT',
                    'PLC',
                    'Hydraulics',
                    'LabVIEW',
                    'ESP32',
                    'Arduino',
                    'MERN Stack',
                    'Flutter',
                  ],
                  subjectOf: {
                    '@type': 'CreativeWork',
                    name: 'Prathamesh Tikone Resume',
                    url: 'https://drive.google.com/file/d/1VQJ1DT0yz7UszkFN-cAU2X5sw_K3eFlJ/view?usp=drive_link',
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <MotionProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  )
}
