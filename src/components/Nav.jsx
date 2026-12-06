import logoDot from '../assets/logo-dot.svg'
import './Nav.css'

export default function Nav({ page }) {
  return (
    <header className="nav">
      <nav className="nav__bar" aria-label="Main">
        <a className="nav__logo" href="#top" aria-label="Melanie, back to top">
          <img className="nav__logo-dot" src={logoDot} alt="" />
          <span className="nav__logo-text">melanie.</span>
        </a>

        <div className="nav__links">
          <a className="nav__link" href="#projects">
            Projects
          </a>
          <a
            className="nav__link"
            href="#/about"
            aria-current={page === 'about' ? 'page' : undefined}
          >
            About Me
          </a>
          <a
            className="nav__cta"
            href="#/say-hi"
            aria-current={page === 'say-hi' ? 'page' : undefined}
          >
            Say hi!
          </a>
        </div>
      </nav>
    </header>
  )
}
