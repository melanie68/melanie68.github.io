import footerDots from '../assets/footer-dots.svg'
import footerCircle from '../assets/footer-circle.svg'
import './Contact.css'
import { EMAIL, LINKEDIN_URL } from '../data/contact'

const EXPLORE = [
  { label: 'Home', href: '#top' },
  { label: 'About me', href: '#/about' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Projects', href: '#projects' },
]

const CONTACT = [
  { label: 'LinkedIn', href: LINKEDIN_URL, external: true },
  { label: 'Email', href: `mailto:${EMAIL}` },
]

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="contact__inner">
        <div className="contact__pitch" data-reveal>
          <img className="contact__dots" src={footerDots} alt="" />
          <h2 className="contact__title">Have an idea?</h2>
          <p className="contact__tagline">// Let’s make it click.</p>
          <p className="contact__lead">
            I’m always open to new opportunities, collaborations, and interesting
            conversations.
          </p>
        </div>

        <nav className="contact__links" aria-label="Footer" data-reveal style={{ '--reveal-delay': '150ms' }}>
          <img className="contact__circle" src={footerCircle} alt="" />

          <div className="contact__col">
            <h3 className="contact__heading">Explore</h3>
            <ul>
              {EXPLORE.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="contact__col">
            <h3 className="contact__heading">Contact Me</h3>
            <ul>
              {CONTACT.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </footer>
  )
}
