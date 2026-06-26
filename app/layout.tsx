import type { Metadata } from 'next'
import { Inter, Oswald, Cormorant_Garamond, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import SmoothScroll from './components/SmoothScroll'
import CustomCursor from './components/CustomCursor'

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
  variable: '--font-cormorant',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Prathamesh Tikone — Developer & Builder',
  description: 'Full-Stack Web & App Developer, AI-based product builder from Thane, Maharashtra. View my portfolio, projects, and download my resume.',
  keywords: [
    'Prathamesh Tikone',
    'Prathamesh Tikone Resume',
    'Prathamesh Tikone Portfolio',
    'Full Stack Developer',
    'MERN Stack',
    'Flutter Developer',
    'AI Developer',
    'Thane',
    'Software Engineer'
  ],
  authors: [{ name: 'Prathamesh Tikone' }],
  creator: 'Prathamesh Tikone',
  metadataBase: new URL('https://my-portfolio-psi-six-36.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Prathamesh Tikone — Developer & Builder',
    description: 'Full-Stack Web & App Developer, AI-based product builder from Thane, Maharashtra.',
    url: 'https://my-portfolio-psi-six-36.vercel.app',
    siteName: 'Prathamesh Tikone Portfolio',
    images: [
      {
        url: '/images/photo.png',
        width: 1200,
        height: 630,
        alt: 'Prathamesh Tikone — Developer & Builder',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prathamesh Tikone — Developer & Builder',
    description: 'Full-Stack Web & App Developer, AI-based product builder from Thane, Maharashtra.',
    images: ['/images/photo.png'],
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
    <html lang="en" className={`${inter.variable} ${oswald.variable} ${cormorant.variable} ${jetbrains.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Prathamesh Tikone",
              "url": "https://my-portfolio-psi-six-36.vercel.app",
              "jobTitle": "Full-Stack Web & App Developer",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Thane",
                "addressRegion": "Maharashtra",
                "addressCountry": "India"
              },
              "sameAs": [
                "https://github.com/praxxz",
                "https://linkedin.com/in/prathamesh-tikone"
              ],
              "knowsAbout": [
                "Web Development",
                "MERN Stack",
                "React",
                "Next.js",
                "Flutter",
                "Android Development",
                "AI Product Development"
              ],
              "subjectOf": {
                "@type": "CreativeWork",
                "name": "Prathamesh Tikone Resume",
                "url": "https://drive.google.com/file/d/1PL-VVRYEoAOwCbs8u5zJVvG59V582iAc/view?usp=drivesdk"
              }
            })
          }}
        />
      </head>
      <body className="antialiased">
        <SmoothScroll>
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}
