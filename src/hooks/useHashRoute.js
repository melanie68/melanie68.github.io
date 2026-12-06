import { useEffect, useState } from 'react'

// Hash routing, so pages work on GitHub Pages without server config.
//   #/about            -> the About Me page
//   #/say-hi           -> the Say hi! (contact) page
//   #/projects/<slug>  -> a project page
//   anything else      -> the home page (#projects, #philosophy… are section anchors)
export function parseRoute(hash) {
  if (/^#\/about\/?$/.test(hash)) return { page: 'about', key: 'about' }
  if (/^#\/say-hi\/?$/.test(hash)) return { page: 'say-hi', key: 'say-hi' }
  const match = hash.match(/^#\/projects\/([\w-]+)/)
  if (match) return { page: 'project', slug: match[1], key: `project:${match[1]}` }
  return { page: 'home', anchor: hash.slice(1) || null, key: 'home' }
}

const instant = (top = 0) => window.scrollTo({ top, behavior: 'instant' })

export default function useHashRoute() {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash))

  useEffect(() => {
    const onChange = () => setRoute(parseRoute(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  // On a page other than home, links to sections that exist on that page (a
  // project's contents list, the footer) just scroll there and keep the URL.
  // Links to home sections fall through and switch back to the home page.
  useEffect(() => {
    if (route.page === 'home') return undefined
    const onClick = (event) => {
      const link = event.target.closest('a[href^="#"]')
      if (!link) return
      const id = link.getAttribute('href').slice(1)
      if (!id || id.startsWith('/')) return
      const target = document.getElementById(id)
      if (!target) return
      event.preventDefault()
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [route.page])

  // After switching pages: other pages open at the top; the home page
  // scrolls to the section that was asked for, if any.
  useEffect(() => {
    if (route.page !== 'home') {
      instant(0)
      return
    }
    const target = route.anchor && document.getElementById(route.anchor)
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else instant(0)
    // Only on page switches, not on every in-page anchor click
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route.key])

  return route
}
