import { useEffect, useState } from 'react'

const pad = (n) => String(n).padStart(2, '0')

/**
 * The orange "contents" circle on project pages. Lists the page's sections
 * and highlights the one you're reading. Styles: src/pages/case-study.css
 * @param {{ items: { id: string, label: string }[] }} props
 */
export default function CaseContents({ items }) {
  const [active, setActive] = useState(items[0]?.id)

  useEffect(() => {
    const sections = items.map((c) => document.getElementById(c.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [items])

  return (
    <nav className="contents" aria-label="On this page">
      <span className="contents__blob contents__blob--peach" aria-hidden="true" />
      <span className="contents__blob contents__blob--dot" aria-hidden="true" />
      <div className="contents__circle">
        <ol className="contents__list">
          {items.map((c, i) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                className={active === c.id ? 'is-active' : undefined}
                aria-current={active === c.id ? 'location' : undefined}
              >
                <span className="contents__num">{pad(i + 1)}</span>
                <span className="contents__label">{c.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}
