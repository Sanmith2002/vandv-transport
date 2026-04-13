'use client'

import { useEffect } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import Link from 'next/link'

const navLinks = [
  { label: 'Destinations', href: '#destinations' },
  { label: 'Experiences',  href: '#experiences'  },
  { label: 'About',        href: '#about'         },
  { label: 'Contact',      href: '#contact'       },
]

export default function Navbar() {
  const scrollY = useMotionValue(0)
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 1])

  useEffect(() => {
    const onScroll = () => scrollY.set(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [scrollY])

  return (
    <motion.header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '0 clamp(1.5rem, 5vw, 4rem)',
    }}>
      <motion.div style={{
        position: 'absolute', inset: 0,
        backgroundColor: 'rgba(5,14,26,0.88)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(59,158,255,0.1)',
        opacity: bgOpacity,
      }} />

      <nav style={{
        position: 'relative', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', height: '72px',
      }}>
        <Link href="/">
          <motion.span style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.4rem', fontWeight: 400,
            color: '#f0f6ff', letterSpacing: '0.05em',
          }}>
            V&amp;V
            <span style={{ color: 'var(--color-accent)', marginLeft: '6px' }}>
              Transport
            </span>
          </motion.span>
        </Link>

        <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none' }}>
          {navLinks.map((link, i) => (
            <motion.li key={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
            >
              <Link href={link.href} style={{
                fontSize: '0.8rem', letterSpacing: '0.12em',
                textTransform: 'uppercase', color: 'rgba(240,246,255,0.6)',
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => (e.currentTarget.style.color = '#f0f6ff')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(240,246,255,0.6)')}
              >
                {link.label}
              </Link>
            </motion.li>
          ))}
        </ul>

        <motion.a href="#contact"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          style={{
            padding: '0.55rem 1.3rem',
            border: '1px solid var(--color-accent)',
            color: 'var(--color-accent)',
            fontSize: '0.78rem', letterSpacing: '0.1em',
            textTransform: 'uppercase', borderRadius: '2px',
            transition: 'all 0.25s', cursor: 'pointer',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'var(--color-accent)'
            e.currentTarget.style.color = '#050e1a'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.color = 'var(--color-accent)'
          }}
        >
          Book now
        </motion.a>
      </nav>
    </motion.header>
  )
}