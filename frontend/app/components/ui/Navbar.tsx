'use client'

/**
 * Navbar.tsx
 * ==========
 * A navbar that starts transparent over the hero image,
 * then gets a frosted glass background when you scroll down.
 *
 * HOW THE SCROLL DETECTION WORKS:
 * We use Lenis's scroll event (via a window scroll listener) to track
 * how far down we are. If scrollY > 50px → add the scrolled style.
 * We use useMotionValue + useTransform from Framer Motion to animate
 * the background opacity smoothly instead of a hard toggle.
 */

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import Link from 'next/link'

const navLinks = [
  { label: 'Destinations', href: '#destinations' },
  { label: 'Experiences',  href: '#experiences'  },
  { label: 'About',        href: '#about'         },
  { label: 'Contact',      href: '#contact'       },
]

export default function Navbar() {
  const scrollY = useMotionValue(0)

  // As scrollY goes from 0 → 80, background opacity goes from 0 → 1
  // useTransform maps one range to another — like GSAP's mapRange
  const bgOpacity  = useTransform(scrollY, [0, 80], [0, 1])
  const textOpacity = useTransform(scrollY, [0, 80], [0.85, 1])

  useEffect(() => {
    const onScroll = () => scrollY.set(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [scrollY])

  return (
    <motion.header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '0 clamp(1.5rem, 5vw, 4rem)',
      }}
    >
      {/* Frosted glass background — opacity driven by scroll */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(10, 10, 10, 0.85)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          opacity: bgOpacity,
        }}
      />

      {/* Nav content — sits above the bg div */}
      <nav
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '72px',
        }}
      >
        {/* Logo */}
        <Link href="/">
          <motion.span
            style={{
              fontFamily: 'var(--font-playfair), Georgia, serif',
              fontSize: '1.4rem',
              fontWeight: 400,
              color: '#fafaf8',
              letterSpacing: '0.05em',
              opacity: textOpacity,
            }}
          >
            V&V
            <span style={{ color: 'var(--color-accent, #c8a96e)', marginLeft: '6px' }}>
              Transport
            </span>
          </motion.span>
        </Link>

        {/* Links — hidden on mobile, shown on md+ */}
        <ul
          style={{
            display: 'flex',
            gap: '2.5rem',
            listStyle: 'none',
          }}
          className="nav-links"
        >
          {navLinks.map((link, i) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.8 + i * 0.08,
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Link
                href={link.href}
                style={{
                  fontSize: '0.85rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'rgba(250,250,248,0.75)',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => {
                  ;(e.target as HTMLElement).style.color = '#fafaf8'
                }}
                onMouseLeave={e => {
                  ;(e.target as HTMLElement).style.color = 'rgba(250,250,248,0.75)'
                }}
              >
                {link.label}
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* CTA button */}
        <motion.a
          href="#contact"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          style={{
            padding: '0.6rem 1.4rem',
            border: '1px solid var(--color-accent, #c8a96e)',
            color: 'var(--color-accent, #c8a96e)',
            fontSize: '0.8rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            borderRadius: '2px',
            transition: 'all 0.25s',
            cursor: 'pointer',
          }}
          onMouseEnter={e => {
            const el = e.currentTarget as HTMLElement
            el.style.background = 'var(--color-accent, #c8a96e)'
            el.style.color = '#0a0a0a'
          }}
          onMouseLeave={e => {
            const el = e.currentTarget as HTMLElement
            el.style.background = 'transparent'
            el.style.color = 'var(--color-accent, #c8a96e)'
          }}
        >
          Book now
        </motion.a>
      </nav>
    </motion.header>
  )
}