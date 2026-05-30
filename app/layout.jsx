import '../src/styles.css'

const SITE_URL = 'https://learnforge.com'
const TITLE = 'LearnForge — Turn any document into training that proves people learned it'
const DESCRIPTION =
  'LearnForge converts SOPs, regulations, policies, and course material into interactive training video with in-video quizzes and an audit trail — proving who participated, what they understood, and that every required point was covered. Built for regulated industries and online education.'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: '%s · LearnForge',
  },
  description: DESCRIPTION,
  keywords: [
    'compliance training video',
    'SOP to video',
    'SCORM video generator',
    'AI training video',
    'audit trail training',
    'RSI Title IV',
    '21 CFR Part 11 training',
    'document to video',
    'LMS training content',
    'regulated industry training',
  ],
  authors: [{ name: 'LearnForge, Inc.' }],
  creator: 'LearnForge, Inc.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'LearnForge',
    title: TITLE,
    description: DESCRIPTION,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0CA678',
}

// JSON-LD structured data for richer search results.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'LearnForge',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description: DESCRIPTION,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: 'First document free' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=Geist:wght@300;400;500;600;700;800;900&family=Geist+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
