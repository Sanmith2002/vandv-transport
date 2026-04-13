/**
 * utils.ts — Shared helper functions
 * ====================================
 */

/**
 * cn() — Conditional class names
 * Merges class strings cleanly. Like clsx but minimal.
 * 
 * Usage: cn('base-class', isActive && 'active', variant === 'dark' && 'dark')
 * Returns: 'base-class active' (falsy values are filtered out)
 */
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ')
}

/**
 * clamp() — Clamp a number between min and max
 * Used for scroll progress calculations.
 * 
 * Usage: clamp(scrollY / 1000, 0, 1) → always returns 0–1
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

/**
 * lerp() — Linear interpolation
 * Smoothly moves a value toward a target each frame.
 * Used in custom cursor, parallax, etc.
 * 
 * Usage: lerp(current, target, 0.1) → moves 10% of the way each call
 */
export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor
}

/**
 * mapRange() — Map a value from one range to another
 * GSAP has this built in, but useful for manual calculations.
 * 
 * Example: mapRange(0.5, 0, 1, 0, 100) → 50
 * "0.5 is halfway through 0–1, so return halfway through 0–100"
 */
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return ((value - inMin) / (inMax - inMin)) * (outMax - outMin) + outMin
}