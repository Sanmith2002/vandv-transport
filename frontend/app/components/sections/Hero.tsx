'use client'

import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const HEADLINE_LINE_1 = 'Discover the'
const HEADLINE_LINE_2 = 'Ocean & Beyond'

function splitWords(sentence: string) {
  return sentence.split(' ').map((word, i) => ({ word, i }))
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.3 },
  },
}

const wordVariants = {
  hidden: { y: '110%', opacity: 0 },
  visible: {
    y: '0%', opacity: 1,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as const },
  },
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef   = useRef<HTMLDivElement>(null)
  const scrollY    = useMotionValue(0)
  const indicatorOpacity = useTransform(scrollY, [0, 300], [1, 0])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        scale: 1.35,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const onScroll = () => scrollY.set(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [scrollY])

  return (
    <section ref={sectionRef} style={{
      position: 'relative', width: '100%', height: '100vh',
      overflow: 'hidden', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
    }}>

      {/* Background image — GSAP zooms this on scroll */}
      <div ref={imageRef} style={{
        position: 'absolute', inset: '-5%',
        backgroundImage: `url('https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1800&q=80')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        transformOrigin: 'center center', willChange: 'transform',
      }} />

      {/* Ocean-toned overlay — teal tint bottom, dark top */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `
          linear-gradient(
            to top,
            rgba(5,14,26,0.97)  0%,
            rgba(5,14,26,0.5)   45%,
            rgba(10,22,60,0.25) 100%
          )
        `,
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 10, textAlign: 'center',
        padding: '0 clamp(1.5rem, 5vw, 4rem)', maxWidth: '1000px',
      }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] as const }}
          style={{
            fontSize: '0.75rem', letterSpacing: '0.28em',
            textTransform: 'uppercase', color: 'var(--color-accent-2)',
            marginBottom: '1.5rem',
          }}
        >
          Coastal &amp; Island Experiences
        </motion.p>

        <h1 style={{
          fontFamily: 'var(--font-serif)', fontSize: 'clamp(3.5rem, 8vw, 9rem)',
          fontWeight: 400, lineHeight: 1.05,
          letterSpacing: '-0.02em', color: '#f0f6ff', marginBottom: '0.1em',
        }}>
          <motion.div variants={containerVariants} initial="hidden" animate="visible"
            style={{ display: 'flex', justifyContent: 'center', gap: '0.25em', flexWrap: 'wrap' }}
          >
            {splitWords(HEADLINE_LINE_1).map(({ word, i }) => (
              <div key={i} style={{ overflow: 'hidden', display: 'inline-block' }}>
                <motion.span variants={wordVariants} style={{ display: 'inline-block' }}>
                  {word}
                </motion.span>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={containerVariants} initial="hidden" animate="visible"
            style={{
              display: 'flex', justifyContent: 'center', gap: '0.25em',
              flexWrap: 'wrap', fontStyle: 'italic', color: 'var(--color-accent)',
            }}
          >
            {splitWords(HEADLINE_LINE_2).map(({ word, i }) => (
              <div key={i} style={{ overflow: 'hidden', display: 'inline-block' }}>
                <motion.span variants={wordVariants} style={{ display: 'inline-block' }}>
                  {word}
                </motion.span>
              </div>
            ))}
          </motion.div>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] as const }}
          style={{
            fontSize: 'clamp(1rem, 1.5vw, 1.15rem)',
            color: 'rgba(90,138,170,0.9)', maxWidth: '480px',
            margin: '1.5rem auto 2.5rem', lineHeight: 1.7,
          }}
        >
          Handcrafted coastal journeys — from hidden coves to open ocean.
          Every wave, every sunset, perfectly arranged.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3, ease: [0.16, 1, 0.3, 1] as const }}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <a href="#destinations" style={{
            padding: '0.9rem 2.2rem',
            background: 'var(--color-accent)',
            color: '#050e1a', fontSize: '0.82rem',
            letterSpacing: '0.1em', textTransform: 'uppercase',
            fontWeight: 500, borderRadius: '2px',
            transition: 'opacity 0.2s', display: 'inline-block',
          }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            Explore Destinations
          </a>
          <a href="#about" style={{
            padding: '0.9rem 2.2rem',
            border: '1px solid rgba(240,246,255,0.25)',
            color: 'rgba(240,246,255,0.8)', fontSize: '0.82rem',
            letterSpacing: '0.1em', textTransform: 'uppercase',
            borderRadius: '2px', transition: 'all 0.2s', display: 'inline-block',
          }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(240,246,255,0.6)'
              e.currentTarget.style.color = '#f0f6ff'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(240,246,255,0.25)'
              e.currentTarget.style.color = 'rgba(240,246,255,0.8)'
            }}
          >
            Our Story
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div style={{
        position: 'absolute', bottom: '2.5rem', left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        gap: '8px', opacity: indicatorOpacity, zIndex: 10,
      }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        <span style={{
          fontSize: '0.62rem', letterSpacing: '0.25em',
          textTransform: 'uppercase', color: 'rgba(90,138,170,0.5)',
        }}>Scroll</span>
        <div style={{
          width: '1px', height: '50px',
          background: 'rgba(59,158,255,0.15)', position: 'relative', overflow: 'hidden',
        }}>
          <motion.div
            style={{
              position: 'absolute', top: 0, left: 0, right: 0,
              height: '40%', background: 'var(--color-accent)',
            }}
            animate={{ y: ['0%', '250%'] }}
            transition={{ duration: 1.2, repeat: Infinity, repeatType: 'loop', ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  )
}