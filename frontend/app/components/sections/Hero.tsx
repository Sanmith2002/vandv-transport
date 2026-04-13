'use client'

/**
 * Hero.tsx — Cinematic Hero Section
 * ===================================
 *
 * WHAT'S HAPPENING IN THIS FILE:
 *
 * 1. IMAGE ZOOM ON SCROLL (GSAP + ScrollTrigger)
 *    The background image starts at scale(1.0).
 *    As you scroll the hero OUT of view, it scales to 1.35.
 *    scrub: 1.5 means: "tie this animation to scroll position,
 *    but lag 1.5 seconds behind" — creates a weightier, cinematic feel.
 *
 * 2. WORD-BY-WORD HEADLINE REVEAL (Framer Motion)
 *    We split the headline string into individual words.
 *    Each word is wrapped in a div with overflow:hidden (the "mask").
 *    Inside, the word slides UP into view from below the mask.
 *    You never see it moving DOWN — it just appears from nothing.
 *    This is called a "reveal from clip" or "curtain reveal".
 *
 * 3. OVERLAY GRADIENT
 *    A dark-to-transparent gradient sits over the image.
 *    This makes white text readable on any photo.
 *
 * 4. SCROLL INDICATOR
 *    A line that pulses downward, telling users to scroll.
 *    Fades out as you scroll (opacity tied to scrollY).
 */

import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─── The headline text — we'll animate each word ───────────────────
const HEADLINE_LINE_1 = 'Discover the'
const HEADLINE_LINE_2 = 'World with Us'

// Helper: split a string into word-animation objects
function splitWords(sentence: string) {
  return sentence.split(' ').map((word, i) => ({ word, i }))
}

// ─── Word animation variants ───────────────────────────────────────
// "container" staggers children (each word)
// "word" defines how each word animates
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,    // each word starts 80ms after the last
      delayChildren: 0.3,       // wait 300ms before first word
    },
  },
}

const wordVariants = {
  hidden: {
    y: '110%',
    opacity: 0,
  },
  visible: {
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.75,
      /**
       * WHY "as const":
       * Framer Motion's TypeScript expects ease to be a specific
       * tuple type [number, number, number, number] — a bezier curve
       * with exactly 4 points. Without "as const", TypeScript infers
       * it as number[] (array of any length) which doesn't match.
       * "as const" freezes it as a readonly tuple of exactly these
       * 4 values, which satisfies Framer Motion's type checker.
       */
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
}

export default function Hero() {
  // Refs point to the DOM elements we'll animate with GSAP
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef   = useRef<HTMLDivElement>(null)

  // Track scroll position to fade out scroll indicator
  const scrollY = useMotionValue(0)
  const indicatorOpacity = useTransform(scrollY, [0, 300], [1, 0])

  // ── GSAP ScrollTrigger: image zoom ──────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        /**
         * scale: 1.35
         * The image zooms IN as the hero scrolls up out of viewport.
         * Start: scale 1.0 (normal)
         * End:   scale 1.35 (zoomed in 35%)
         *
         * The image container has overflow:hidden so the zoom
         * doesn't bleed outside the section boundaries.
         */
        scale: 1.35,

        /**
         * ease: 'none'
         * IMPORTANT: when scrub is true, you almost always want ease:'none'.
         * The scrollTrigger's scrub IS the easing — it controls
         * playback speed by lagging behind the scroll position.
         * Adding a GSAP ease on top creates double-easing artifacts.
         */
        ease: 'none',

        scrollTrigger: {
          trigger: sectionRef.current,

          /**
           * start: 'top top'
           * "When the TOP of the section hits the TOP of the viewport"
           * = the moment the hero fills the screen, zoom begins.
           */
          start: 'top top',

          /**
           * end: 'bottom top'
           * "When the BOTTOM of the section reaches the TOP of the viewport"
           * = the hero has fully scrolled away, zoom is complete.
           */
          end: 'bottom top',

          /**
           * scrub: 1.5
           * Ties animation progress to scroll position.
           * The number (1.5) = seconds of lag behind your scroll.
           * Higher number → smoother, more cinematic.
           * scrub: true → instant (no lag).
           */
          scrub: 1.5,
        },
      })
    }, sectionRef) // scope: only affects elements inside sectionRef

    return () => ctx.revert() // cleanup all GSAP animations on unmount
  }, [])

  // Track scrollY for scroll indicator
  useEffect(() => {
    const onScroll = () => scrollY.set(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [scrollY])

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',          // full viewport height
        overflow: 'hidden',       // CRITICAL: clips the zooming image
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* ── Background Image ──────────────────────────────────────
          This div IS the image (via backgroundImage CSS).
          We animate THIS element's scale, not an <img> tag.
          Why? Because transformOrigin:'center center' on a div
          is more reliable cross-browser than on an img element.

          The image starts slightly larger than 100% (set via
          backgroundSize: 'cover') so zooming in doesn't reveal
          white edges.

          REPLACE the URL below with your own hero image.
          Put it in /public/images/hero.jpg
          Then use: backgroundImage: "url('/images/hero.jpg')"
      ──────────────────────────────────────────────────────────── */}
      <div
        ref={imageRef}
        style={{
          position: 'absolute',
          inset: '-5%',           // slightly oversized to prevent edge gaps during zoom
          backgroundImage: `url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1800&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transformOrigin: 'center center',
          willChange: 'transform', // hint GPU: this element will animate
        }}
      />

      {/* ── Dark overlay gradient ────────────────────────────────
          Two gradients layered:
          1. Bottom-to-top dark gradient (for text readability)
          2. Overall dark tint (50% opacity)

          Without this, white text on a bright sky photo = unreadable.
      ──────────────────────────────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            linear-gradient(
              to top,
              rgba(10,10,10,0.95) 0%,
              rgba(10,10,10,0.4)  40%,
              rgba(10,10,10,0.2)  100%
            )
          `,
        }}
      />

      {/* ── Hero Content ─────────────────────────────────────── */}
      <div
        style={{
          position: 'relative',   // above the image & overlay
          zIndex: 10,
          textAlign: 'center',
          padding: '0 clamp(1.5rem, 5vw, 4rem)',
          maxWidth: '1000px',
        }}
      >

        {/* Eyebrow label — fades in first */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontSize: '0.8rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'var(--color-accent, #c8a96e)',
            marginBottom: '1.5rem',
          }}
        >
          Luxury Travel & Tourism
        </motion.p>

        {/* ── Animated Headline ─────────────────────────────────
            Each line is a <motion.div> with variants.
            Each word inside is wrapped in TWO divs:
            - outer div: overflow:hidden  ← the MASK
            - inner motion.span: animates from y:110% to y:0%

            The mask hides the word until it slides into view.
            This creates the "emerging from below" reveal effect.
        ───────────────────────────────────────────────────────── */}
        <h1 style={{
          fontFamily: 'var(--font-playfair), Georgia, serif',
          fontSize: 'clamp(3.5rem, 8vw, 9rem)',
          fontWeight: 400,
          lineHeight: 1.05,
          letterSpacing: '-0.02em',
          color: '#fafaf8',
          marginBottom: '0.1em',
        }}>

          {/* Line 1 */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{ display: 'flex', justifyContent: 'center', gap: '0.25em', flexWrap: 'wrap' }}
          >
            {splitWords(HEADLINE_LINE_1).map(({ word, i }) => (
              /* The mask — overflow:hidden clips the sliding word */
              <div key={i} style={{ overflow: 'hidden', display: 'inline-block' }}>
                <motion.span
                  variants={wordVariants}
                  style={{ display: 'inline-block' }}
                >
                  {word}
                </motion.span>
              </div>
            ))}
          </motion.div>

          {/* Line 2 — italic for contrast */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '0.25em',
              flexWrap: 'wrap',
              fontStyle: 'italic',
              color: 'var(--color-accent, #c8a96e)',
            }}
            transition={{ delayChildren: 0.45 }}  // line 2 starts after line 1
          >
            {splitWords(HEADLINE_LINE_2).map(({ word, i }) => (
              <div key={i} style={{ overflow: 'hidden', display: 'inline-block' }}>
                <motion.span
                  variants={wordVariants}
                  style={{ display: 'inline-block' }}
                >
                  {word}
                </motion.span>
              </div>
            ))}
          </motion.div>
        </h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontSize: 'clamp(1rem, 1.5vw, 1.2rem)',
            color: 'rgba(250,250,248,0.6)',
            maxWidth: '480px',
            margin: '1.5rem auto 2.5rem',
            lineHeight: 1.7,
            fontFamily: 'var(--font-inter), sans-serif',
          }}
        >
          Handcrafted journeys to the world's most extraordinary destinations.
          Every detail, perfectly arranged.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <a
            href="#destinations"
            style={{
              padding: '0.9rem 2.2rem',
              background: 'var(--color-accent, #c8a96e)',
              color: '#0a0a0a',
              fontSize: '0.85rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              fontWeight: 500,
              borderRadius: '2px',
              transition: 'transform 0.2s, opacity 0.2s',
              display: 'inline-block',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            Explore Destinations
          </a>
          <a
            href="#about"
            style={{
              padding: '0.9rem 2.2rem',
              border: '1px solid rgba(250,250,248,0.3)',
              color: 'rgba(250,250,248,0.85)',
              fontSize: '0.85rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              borderRadius: '2px',
              transition: 'border-color 0.2s, color 0.2s',
              display: 'inline-block',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(250,250,248,0.7)'
              e.currentTarget.style.color = '#fafaf8'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(250,250,248,0.3)'
              e.currentTarget.style.color = 'rgba(250,250,248,0.85)'
            }}
          >
            Our Story
          </a>
        </motion.div>
      </div>

      {/* ── Scroll Indicator ────────────────────────────────────
          A subtle animated line + "scroll" text at the bottom.
          Uses Framer Motion's opacity transform to fade out
          as the user scrolls (handled by the scrollY useTransform above).
      ───────────────────────────────────────────────────────── */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          opacity: indicatorOpacity,
          zIndex: 10,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        <span style={{
          fontSize: '0.65rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'rgba(250,250,248,0.4)',
        }}>
          Scroll
        </span>

        {/* Animated line — a dot that falls down */}
        <div style={{
          width: '1px',
          height: '50px',
          background: 'rgba(250,250,248,0.15)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <motion.div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '40%',
              background: 'var(--color-accent, #c8a96e)',
            }}
            animate={{ y: ['0%', '250%'] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              repeatType: 'loop',
              ease: 'easeInOut',
            }}
          />
        </div>
      </motion.div>
    </section>
  )
}