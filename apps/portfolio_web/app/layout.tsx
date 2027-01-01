import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const SITE_URL = 'https://new-ai-era-portfolio.vercel.app'; // apna real domain daal dena
const SITE_NAME = 'Muhammad Husnain Rashid — Portfolio';
const SITE_TITLE = 'Muhammad Husnain Rashid — MERN & Next.js Developer';
const SITE_DESC =
  'MERN Stack & Next.js Developer from Rawalpindi, Pakistan. Building scalable SaaS products with Docker, CI/CD, Cloudinary WebP/Video pipelines, secure backends, and Agentic AI in Python.';

/* ================= Metadata ================= */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: SITE_TITLE,
    template: '%s | Muhammad Husnain Rashid',
  },
  description: SITE_DESC,
  applicationName: SITE_NAME,
  authors: [{ name: 'Muhammad Husnain Rashid' }],
  creator: 'Muhammad Husnain Rashid',
  publisher: 'Muhammad Husnain Rashid',

  keywords: [
    'Muhammad Husnain Rashid',
    'MERN Stack Developer',
    'Next.js Developer',
    'React Developer',
    'Full Stack Developer Pakistan',
    'Node.js Developer',
    'TypeScript Developer',
    'Cloudinary WebP Video Pipeline',
    'Docker CI/CD Developer',
    'Agentic AI Python',
    'SaaS Developer Rawalpindi',
    'Portfolio 2025',
  ],

  category: 'technology',
  classification: 'Portfolio',

  alternates: {
    canonical: '/',
  },

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESC,
    images: [
      {
        url: '/og-image.png', // public/og-image.png (1200x630) rakh dena
        width: 1200,
        height: 630,
        alt: 'Muhammad Husnain Rashid — MERN & Next.js Developer',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESC,
    images: ['/og-image.png'],
    creator: '@yourhandle', // apna X/Twitter handle ya hata dena
  },

  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
    shortcut: '/favicon.ico',
  },

  manifest: '/site.webmanifest',

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  referrer: 'origin-when-cross-origin',
};

/* ================= Viewport (theme-color lives here in Next 14+) ================= */
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  colorScheme: 'dark',
  themeColor: [
    // Light mode / supported browsers — gold accent from project
    { media: '(prefers-color-scheme: light)', color: '#e6b884' },
    // Dark mode — obsidian + gold
    { media: '(prefers-color-scheme: dark)', color: '#0b0a09' },
  ],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050505] text-[#f6f2ea]">
        {children}
      </body>
    </html>
  );
}
