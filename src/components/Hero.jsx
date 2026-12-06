import blob1 from '../assets/blob-1.svg'
import blob2 from '../assets/blob-2.svg'
import blob3 from '../assets/blob-3.svg'
import roleDot from '../assets/role-dot.svg'
import arrowCta from '../assets/arrow-cta-white.svg'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__role" data-reveal>
            <span>Software Engineer</span>
            <img className="hero__role-dot" src={roleDot} alt="" />
            <span>Front-end &amp; Full-stack Development</span>
          </p>

          <h1 className="hero__title" data-reveal style={{ '--reveal-delay': '100ms' }}>
            Bright ideas.
            <em>// Byte-sized solutions</em>
          </h1>

          <div className="hero__bio" data-reveal style={{ '--reveal-delay': '200ms' }}>
            <p>
              <strong>Hi, I’m Melanie!</strong> Part developer, part designer,
              full-time curious human. From enterprise tools to friendly little
              web apps, I turn bright ideas into thoughtful experiences.
            </p>
            <p>
              Basically, I make things <strong>click</strong>. Literally and
              figuratively.
            </p>
          </div>

          <a className="hero__cta" href="#projects" data-reveal style={{ '--reveal-delay': '300ms' }}>
            <img className="hero__cta-arrow" src={arrowCta} alt="" />
            <span>View my projects</span>
          </a>
        </div>

        <div className="hero__art" aria-hidden="true" data-reveal="scale" style={{ '--reveal-delay': '150ms' }}>
          <img className="hero__blob hero__blob--1" src={blob1} alt="" />
          <img className="hero__blob hero__blob--2" src={blob2} alt="" />
          <img className="hero__blob hero__blob--3" src={blob3} alt="" />
        </div>
      </div>
    </section>
  )
}
