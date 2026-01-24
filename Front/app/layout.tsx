import type { Metadata } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
// <CHANGE> Added ThemeProvider for dark mode support
import { ThemeProvider } from '@/components/theme-provider'
import { AuthProvider } from '@/context/AuthContext'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: '--font-sans' });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'DZ-RentIt - Borrow instead of buying',
  description: 'The trusted platform to borrow the things you need and make money from the things you own. Join Algeria\'s leading peer-to-peer rental marketplace.',
  generator: 'v0.app',
  keywords: ['rental', 'marketplace', 'peer-to-peer', 'Algeria', 'DZ', 'equipment rental', 'tool sharing'],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}>
        {/* Wrap with AuthProvider to make authentication available throughout the app */}
        <AuthProvider>
          {/* <CHANGE> Wrapped children with ThemeProvider for dark mode functionality */}
          <ThemeProvider defaultTheme="system" storageKey="dzrentit-theme">
            {children}
            <Toaster position="top-right" />
          </ThemeProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
