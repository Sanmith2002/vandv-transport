'use client'

/**
 * SmoothScroll.tsx — Fixed Lenis Setup
 * ======================================
 *
 * WHAT CHANGED FROM v1:
 * - Removed the wrapper <div> entirely
 * - Removed overflow:hidden from html/body (in globals.css)
 * - Lenis now targets the WINDOW directly (default behaviour)
 *
 * WHY v1 BROKE MOUSE WHEEL:
 * When you set overflow:hidden on html/body, the browser sees
 * no scrollable content and ignores wheel events entirely.
 * Lenis never received them, so nothing moved.
 *
 * HOW THIS VERSION WORKS:
 * 1. Body scrolls normally (no overflow hidden)
 * 2. Lenis intercepts 'wheel' and 'touch' events on the window
 * 3. It cancels the native scroll and replaces it with its own
 *    smooth animation using requestAnimationFrame
 * 4. GSAP ticker drives Lenis's RAF so they stay frame-perfect
 */

import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    })

    // Keep GSAP ScrollTrigger in sync with Lenis scroll position
    lenis.on('scroll', ScrollTrigger.update)

    // Store ref to the RAF function so we can remove it on cleanup
    // (Arrow functions can't be removed if you create a new one each time)
    const rafFn = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(rafFn)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(rafFn)
      lenis.destroy()
    }
  }, [])

  // No wrapper div — children render directly, window is the scroller
  return <>{children}</>
}