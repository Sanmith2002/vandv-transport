/**
 * layout.tsx — Root Layout
 * ========================
 * 
 * This is the shell that wraps EVERY page in your app.
 * It renders once and never unmounts as users navigate.
 * 
 * We put SmoothScroll here so Lenis is always active,
 * on every page, without re-initializing on navigation.
 */

import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import SmoothScroll from './components/providers/SmoothScroll'
import './globals.css'

/**
 * Google Fonts via next/font
 * next/font downloads fonts at BUILD TIME — no runtime fetch,
 * no flash of unstyled text, no layout shift. Always use this
 * instead of a <link> tag in Next.js.
 */
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',       // makes it available as CSS variable
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'VandV Transport — Travel & Tourism',
  description: 'Discover extraordinary destinations. Luxury travel experiences crafted for you.',
  openGraph: {
    title: 'VandV Transport — Travel & Tourism',
    description: 'Discover extraordinary destinations.',
    type: 'website',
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
      className={`${inter.variable} ${playfair.variable}`}
      /**
       * suppressHydrationWarning: prevents React warning when
       * browser extensions modify the HTML between server/client render.
       * Safe to use on <html> element only.
       */
      suppressHydrationWarning
    >
      <body>
        {/**
         * SmoothScroll wraps everything.
         * Lenis will control scrolling inside this wrapper.
         * All your page content lives inside here.
         */}
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}