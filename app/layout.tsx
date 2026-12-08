import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import AIAssistant from '@/components/AIAssistant'
import './globals.css'

// Self-hosted so no network fetch is needed at build/runtime (proxy-safe).
const instrumentSerif = localFont({
  src: [
    { path: './fonts/InstrumentSerif-Italic.ttf', weight: '400', style: 'italic' },
    { path: './fonts/InstrumentSerif-Regular.ttf', weight: '400', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-instrument-serif',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.hamzabeizig.com'),
  title: 'Hamza Beizig | Full Stack Java / Angular Engineer',
  description:
    'Portfolio of Hamza Beizig, Full Stack Java / Angular engineer with 4 years of experience on international projects (Tunisia, France, Luxembourg, Switzerland). Spring Boot APIs, Angular interfaces, clean and tested code.',
  keywords: [
    'Hamza Beizig',
    'Full Stack Developer',
    'Java',
    'Spring Boot',
    'Angular',
    'TypeScript',
    'REST API',
    'JPA',
    'Hibernate',
    'Liquibase',
    'JUnit',
    'GitLab CI/CD',
    'Software Engineer Tunisia',
  ],
  authors: [{ name: 'Hamza Beizig' }],
  creator: 'Hamza Beizig',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.hamzabeizig.com',
    title: 'Hamza Beizig | Full Stack Java / Angular Engineer',
    description:
      '4 years building business applications for international clients — Spring Boot APIs, Angular interfaces, from requirements to delivery.',
    siteName: 'Hamza Beizig Portfolio',
    images: [{ url: '/logo-hb.png', width: 1200, height: 630, alt: 'Hamza Beizig — Full Stack Java / Angular Engineer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hamza Beizig | Full Stack Java / Angular Engineer',
    description: 'Full Stack Java / Angular engineer with 4 years of international experience.',
    images: ['/logo-hb.png'],
  },
  icons: { icon: '/logo-hb.png', shortcut: '/logo-hb.png', apple: '/apple-icon.png' },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="font-sans antialiased">
        {children}
        <AIAssistant />
        <Analytics />
      </body>
    </html>
  )
}
