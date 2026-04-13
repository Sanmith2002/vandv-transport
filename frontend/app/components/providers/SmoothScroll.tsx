'use client'

/**
 * SmoothScroll.tsx — Lenis Smooth Scroll Provider
 * ================================================
 * 
 * WHY THIS EXISTS:
 * The browser's default scroll is "digital" — it jumps pixel by pixel
 * with no inertia. Lenis replaces it with a physics-based scroll that
 * has momentum, deceleration, and feels like native iOS scrolling.
 * 
 * HOW IT WORKS:
 * 1. We hide the browser's actual scroll (overflow: hidden on html/body)
 * 2. Lenis intercepts wheel/touch events
 * 3. It updates a virtual scroll position with easing applied
 * 4. On every animation frame (raf), it translates the content instead
 * 
 * GSAP SYNC:
 * GSAP's ScrollTrigger reads window.scrollY to know where you are.
 * But Lenis overrides scroll, so ScrollTrigger would be out of sync.
 * We fix this by telling Lenis to emit scroll events that GSAP listens to.
 */

import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register ScrollTrigger plugin with GSAP — do this once, globally
gsap.registerPlugin(ScrollTrigger)

interface SmoothScrollProps {
  children: React.ReactNode
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // ── Create Lenis instance ──
    const lenis = new Lenis({
      /**
       * duration: how long the scroll animation lasts (in seconds).
       * Higher = more smooth/floaty. Lower = snappier.
       * 1.2 is the sweet spot for travel/luxury sites.
       */
      duration: 1.2,

      /**
       * easing: the curve of scroll deceleration.
       * This function means: starts fast, decelerates exponentially.
       * The formula: 1 - 2^(-10t) creates that "settling" feeling.
       */
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),

      /**
       * orientation: 'vertical' (default) or 'horizontal'
       */
      orientation: 'vertical',

      /**
       * gestureOrientation: which gesture direction to intercept
       */
      gestureOrientation: 'vertical',

      /**
       * smoothWheel: apply smoothing to mouse wheel events.
       * Without this, only touch/trackpad gets smooth.
       */
      smoothWheel: true,
    })

    lenisRef.current = lenis

    // ── Sync Lenis with GSAP ScrollTrigger ──
    // Every time Lenis scrolls, tell ScrollTrigger about it.
    // Without this, scroll-triggered animations fire at wrong positions.
    lenis.on('scroll', ScrollTrigger.update)

    // ── The RAF (requestAnimationFrame) loop ──
    // On every frame, GSAP ticker calls lenis.raf(time)
    // This makes Lenis update its scroll position.
    // We use GSAP's ticker instead of our own RAF so they stay in sync.
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000) // GSAP time is in seconds, Lenis wants ms
    })

    // Tell GSAP not to add its own lag smoothing (Lenis handles this)
    gsap.ticker.lagSmoothing(0)

    // ── Cleanup ──
    // When component unmounts, destroy Lenis and remove the ticker
    return () => {
      gsap.ticker.remove((time) => lenis.raf(time * 1000))
      lenis.destroy()
    }
  }, [])

  return (
    // data-lenis-scroll tells our CSS to make this element scrollable
    // This is the ONE element Lenis controls
    <div ref={wrapperRef} data-lenis-scroll>
      {children}
    </div>
  )
}