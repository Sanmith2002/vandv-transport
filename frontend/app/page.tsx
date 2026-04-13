/**
 * page.tsx — Home Page
 * ====================
 * This is the root page of your app (the "/" route).
 *
 * In Next.js App Router:
 * - layout.tsx  = persistent shell (Navbar, SmoothScroll)
 * - page.tsx    = the actual page content
 * - template.tsx = re-renders on route change (for page transitions later)
 *
 * We keep this file clean — just importing and stacking sections.
 * Each section is its own component in /components/sections/.
 */

import Navbar from './components/ui/Navbar'
import Hero   from './components/sections/Hero'

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />

      {/*
        ── Coming up next ──────────────────────────────────────
        We'll add these sections one by one:

        <StatsBar />          ← animated numbers (visits, tours, years)
        <Destinations />      ← horizontal scroll gallery
        <FeaturedTour />      ← pinned scroll with parallax layers
        <Experiences />       ← clip-path image reveals
        <Testimonials />      ← smooth carousel
        <ContactSection />    ← booking form
        ─────────────────────────────────────────────────────── */}

      {/* Temporary spacer so you can test the hero scroll zoom */}
      <div style={{
        height: '200vh',
        background: 'linear-gradient(to bottom, #0a0a0a, #111)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <p style={{
          color: 'rgba(255,255,255,0.2)',
          fontFamily: 'var(--font-playfair), serif',
          fontSize: '1.5rem',
          letterSpacing: '0.1em',
        }}>
          — Next sections coming —
        </p>
      </div>
    </main>
  )
}