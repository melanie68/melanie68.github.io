import { useEffect } from 'react'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Page-wide scroll effects, set up from App and re-run when `pageKey` changes:
 * - Elements with `data-reveal` fade/slide in the first time they enter the
 *   viewport. `data-reveal="left" | "right" | "scale"` changes the direction,
 *   and `style={{ '--reveal-delay': '120ms' }}` staggers siblings.
 * - Writes the scroll position to CSS variables on <html>:
 *   `--scroll-y` (px, for parallax) and `--scroll-progress` (0 to 1).
 * - Toggles `is-scrolled` on <html> once the page has moved past the top.
 */
export default function useScrollEffects(pageKey) {
  useEffect(() => {
    const root = document.documentElement

    // Reveal on scroll. Without JS, or with reduced motion, nothing is hidden.
    let observer
    if (!reducedMotion() && 'IntersectionObserver' in window) {
      root.classList.add('can-reveal')
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            // Also reveal anything already above the viewport (e.g. a reload
            // that restores the scroll position halfway down the page)
            if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
              entry.target.classList.add('is-revealed')
              observer.unobserve(entry.target)
            }
          })
        },
        { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
      )
      document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    }

    // Scroll position to CSS, at most once per frame
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const max = root.scrollHeight - window.innerHeight
      root.style.setProperty('--scroll-y', `${y}px`)
      root.style.setProperty('--scroll-progress', max > 0 ? (y / max).toFixed(4) : '0')
      root.classList.toggle('is-scrolled', y > 40)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      observer?.disconnect()
      root.classList.remove('can-reveal')
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [pageKey])
}
