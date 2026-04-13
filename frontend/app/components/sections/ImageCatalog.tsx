'use client'

/**
 * ImageCatalog.tsx — Scattered Gallery + Center Zoom
 * ====================================================
 *
 * HOW THIS SECTION WORKS (read this before touching the code):
 *
 * PHASE 1 — Entry (section scrolls into view):
 *   The 5 images fade + slide in with a stagger.
 *   The whole grid appears like a Polaroid scatter landing on a table.
 *
 * PHASE 2 — Pin + Zoom (scroll through the section):
 *   The section gets PINNED to the viewport.
 *   While pinned, the CENTER image scales up from 1x → ~12x.
 *   The 4 surrounding images fade OUT as the center grows.
 *   The center image eventually fills the entire screen.
 *   This creates the "flying into a destination" effect.
 *
 * PHASE 3 — Unpin:
 *   After the zoom completes, the pin releases.
 *   The next section scrolls in from below.
 *
 * KEY CONCEPTS:
 *
 * PIN:
 *   ScrollTrigger's pin:true freezes the element at its scroll position.
 *   The page still scrolls (pinSpacing:true adds blank space below),
 *   but the pinned element STAYS on screen. This gives you a "window"
 *   of scroll distance to animate inside.
 *
 * TIMELINE + SCRUB:
 *   gsap.timeline() chains multiple animations sequentially.
 *   When that timeline has a scrub ScrollTrigger, ALL animations
 *   in the timeline are tied to scroll position simultaneously.
 *   tl.to(a, {}, 0)     ← starts at 0% of scroll
 *   tl.to(b, {}, 0.3)   ← starts at 30% of scroll
 *   tl.to(c, {}, 0.5)   ← starts at 50% of scroll
 *
 * SCALE MATH:
 *   The center image is ~400px wide inside a 1400px viewport.
 *   To fill the screen: 1400/400 = 3.5x bare minimum.
 *   We go to 12x to ensure full coverage on all screen sizes,
 *   and use overflow:hidden on the section to clip it.
 */

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ── Destination images (replace with your own from /public/images/) ──
const IMAGES = {
  topLeft:     'https://images.unsplash.com/photo-1520454974749-a085f4c10ae9?w=700&q=80', // Maldives
  bottomLeft:  'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=700&q=80', // Beach chairs
  center:      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=85', // Tropical coast — THE ZOOM IMAGE
  topRight:    'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=700&q=80', // Snorkeling
  bottomRight: 'https://images.unsplash.com/photo-1540202404-a2f29016b523?w=700&q=80', // Island aerial
}

// ── Entry animation variants for the surrounding images ──
const imageEnter = {
  hidden:  { opacity: 0, y: 40, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as const },
  }),
}

export default function ImageCatalog() {
  // Refs for every element GSAP will touch
  const sectionRef    = useRef<HTMLElement>(null)
  const gridRef       = useRef<HTMLDivElement>(null)
  const centerRef     = useRef<HTMLDivElement>(null)   // the zoom image wrapper
  const topLeftRef    = useRef<HTMLDivElement>(null)
  const bottomLeftRef = useRef<HTMLDivElement>(null)
  const topRightRef   = useRef<HTMLDivElement>(null)
  const bottomRightRef = useRef<HTMLDivElement>(null)
  const headingRef    = useRef<HTMLDivElement>(null)
  const arrowsRef     = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sideImages = [
        topLeftRef.current,
        bottomLeftRef.current,
        topRightRef.current,
        bottomRightRef.current,
        headingRef.current,
        arrowsRef.current,
      ]

      /**
       * THE MAIN SCROLL TIMELINE
       * end: '+=250%' means "stay pinned for 2.5x viewport heights of scroll"
       * That gives us plenty of scroll runway for the zoom animation.
       */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=250%',
          scrub: 2,        // 2s lag — heavier, more cinematic feel
          pin: true,
          pinSpacing: true, // adds real scroll space below the section
          anticipatePin: 1, // prevents jump when pinning starts
        },
      })

      /**
       * PHASE 1 (0% → 35% of scroll):
       * Side images fade out, scale down slightly.
       * They "step back" to reveal the center.
       */
      tl.to(sideImages, {
        opacity: 0,
        scale: 0.88,
        y: -20,
        duration: 0.4,    // timeline duration units (not seconds)
        ease: 'power2.in',
      }, 0)               // ← starts at position 0 in the timeline

      /**
       * PHASE 2 (25% → 100% of scroll):
       * Center image scales from 1 → 12.
       * It ALSO expands its border-radius to 0 (removes rounded corners
       * as it fills the screen — a nice detail).
       *
       * Starting at 0.25 means it begins while sides are still fading,
       * creating an overlap that feels natural.
       */
      tl.to(centerRef.current, {
        scale: 12,
        borderRadius: '0px',
        duration: 1,
        ease: 'power2.inOut',
      }, 0.25)            // ← starts at 25% into the timeline

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    /**
     * SECTION WRAPPER
     * height: 100vh — the visible height (pin keeps it here)
     * overflow: hidden — clips the zooming image
     * The actual scroll distance is added by ScrollTrigger's pinSpacing
     */
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        background: 'var(--color-bg-mid)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Subtle background texture — radial gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(59,158,255,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/*
        ── CATALOG GRID ──────────────────────────────────────────────
        3-column grid:
        Column 1: two stacked images (top-left, bottom-left)
        Column 2: center image (spans full height) + heading + arrows
        Column 3: two stacked images (top-right, bottom-right)
      ─────────────────────────────────────────────────────────────── */}
      <div
        ref={gridRef}
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.15fr 1fr',
          gridTemplateRows: '1fr 1fr',
          gap: '10px',
          width: 'min(1100px, 92vw)',
          height: 'min(620px, 78vh)',
          position: 'relative',
          zIndex: 2,
        }}
      >

        {/* ── TOP LEFT ──────────────────────────────── */}
        <motion.div
          ref={topLeftRef}
          custom={0}
          variants={imageEnter}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
          style={{
            gridRow: 1, gridColumn: 1,
            borderRadius: '6px',
            overflow: 'hidden',
            transform: 'rotate(-1.2deg) translateY(-6px)',  /* subtle scatter */
          }}
        >
          <img
            src={IMAGES.topLeft}
            alt="Maldives overwater villas"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </motion.div>

        {/* ── BOTTOM LEFT ───────────────────────────── */}
        <motion.div
          ref={bottomLeftRef}
          custom={1}
          variants={imageEnter}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
          style={{
            gridRow: 2, gridColumn: 1,
            borderRadius: '6px',
            overflow: 'hidden',
            transform: 'rotate(0.8deg) translateY(6px)',
          }}
        >
          <img
            src={IMAGES.bottomLeft}
            alt="Tropical beach"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </motion.div>

        {/* ── CENTER COLUMN (heading + image + arrows) ── */}
        <div style={{
          gridRow: '1 / 3', gridColumn: 2,
          display: 'flex', flexDirection: 'column',
          gap: '12px', alignItems: 'center',
        }}>

          {/* Heading above the image */}
          <div ref={headingRef} style={{ textAlign: 'center', paddingTop: '4px' }}>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.1rem, 2.2vw, 1.6rem)',
                fontWeight: 400, fontStyle: 'italic',
                lineHeight: 1.2, color: '#f0f6ff',
                letterSpacing: '-0.01em',
              }}
            >
              Where Every<br />Wave Tells a Story
            </motion.p>
          </div>

          {/*
            ── THE ZOOM IMAGE ────────────────────────────────────
            This is the star. GSAP will scale THIS div from 1x → 12x.
            The image inside uses objectFit:cover so it stays framed.
            
            overflow:hidden on this div clips the image during zoom.
            BUT the section's overflow:hidden is what contains it
            once it grows beyond this div's boundaries.
          ──────────────────────────────────────────────────────── */}
          <div
            ref={centerRef}
            style={{
              flex: 1,
              width: '100%',
              borderRadius: '8px',
              overflow: 'hidden',
              position: 'relative',
              transformOrigin: 'center center',
              willChange: 'transform',
              cursor: 'pointer',
            }}
          >
            <img
              src={IMAGES.center}
              alt="Tropical coastal destination"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />

            {/* Overlay label on the center image */}
            <div style={{
              position: 'absolute', bottom: '14px', left: '14px', right: '14px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
            }}>
              <span style={{
                fontSize: '0.7rem', letterSpacing: '0.15em',
                textTransform: 'uppercase', color: 'rgba(240,246,255,0.7)',
                background: 'rgba(5,14,26,0.5)',
                backdropFilter: 'blur(8px)', padding: '4px 10px', borderRadius: '2px',
              }}>
                Scroll to explore →
              </span>
            </div>
          </div>

          {/* Navigation arrows */}
          <div
            ref={arrowsRef}
            style={{ display: 'flex', gap: '10px', paddingBottom: '4px' }}
          >
            {['←', '→'].map((arrow, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + i * 0.1, duration: 0.4 }}
                style={{
                  width: '44px', height: '44px', borderRadius: '50%',
                  background: 'rgba(240,246,255,0.1)',
                  border: '1px solid rgba(240,246,255,0.15)',
                  color: '#f0f6ff', fontSize: '1rem',
                  cursor: 'pointer', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(59,158,255,0.2)'
                  e.currentTarget.style.borderColor = 'var(--color-accent)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(240,246,255,0.1)'
                  e.currentTarget.style.borderColor = 'rgba(240,246,255,0.15)'
                }}
              >
                {arrow}
              </motion.button>
            ))}
          </div>
        </div>

        {/* ── TOP RIGHT ─────────────────────────────── */}
        <motion.div
          ref={topRightRef}
          custom={2}
          variants={imageEnter}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
          style={{
            gridRow: 1, gridColumn: 3,
            borderRadius: '6px', overflow: 'hidden',
            transform: 'rotate(1deg) translateY(-4px)',
          }}
        >
          <img
            src={IMAGES.topRight}
            alt="Snorkeling in crystal waters"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </motion.div>

        {/* ── BOTTOM RIGHT ──────────────────────────── */}
        <motion.div
          ref={bottomRightRef}
          custom={3}
          variants={imageEnter}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
          style={{
            gridRow: 2, gridColumn: 3,
            borderRadius: '6px', overflow: 'hidden',
            transform: 'rotate(-0.8deg) translateY(5px)',
          }}
        >
          <img
            src={IMAGES.bottomRight}
            alt="Aerial view of island"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </motion.div>

      </div>
    </section>
  )
}