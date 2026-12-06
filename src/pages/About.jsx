import photo from '../assets/about/melanie.jpg'
import './About.css'

// Orange phrases are the highlights from the Figma (Lexend Medium, orange).
const Hi = ({ children }) => <strong className="about__hi">{children}</strong>

export default function About() {
  return (
    <main className="about">
      <div className="about__inner">
        <h1 className="about__label" data-reveal>
          <span className="about__label-dot" aria-hidden="true" />
          <span className="about__label-text">about me</span>
        </h1>

        <div className="about__grid">
          <div className="about__copy">
            <h2 className="about__title" data-reveal style={{ '--reveal-delay': '100ms' }}>
              Hi, I am <span className="about__name">Melanie!</span>
            </h2>

            <div className="about__bio" data-reveal style={{ '--reveal-delay': '200ms' }}>
              <p>
                My journey has always been shaped by{' '}
                <Hi>curiosity and a willingness to explore the unfamiliar</Hi>. I immigrated to the
                U.S. from Ecuador when I was eight, growing up between languages and cultures and
                learning to find my place in new environments. Years later, that same curiosity
                took me to Germany for a software engineering internship, where I challenged myself
                to{' '}
                <Hi>
                  step outside my comfort zone, become more independent, and embrace a different
                  perspective.
                </Hi>
              </p>
              <p>
                These experiences have shaped the way I see the world and approach design. I’m
                fascinated by how people interact with the things around them and how technology
                can make those experiences more <Hi>intuitive, accessible, and meaningful.</Hi> I
                love turning ideas into something real, something{' '}
                <Hi>people can see, click, and interact with.</Hi> That’s what drew me to the
                intersection of computer science and design at Northwestern, where I study Computer
                Science and pursue the Segal Design Certificate in Digital Design Development.
              </p>
              <p>
                When I’m not coding, you’ll probably find me experimenting with graphic design,
                making phone wallpapers, watching anime, or learning a new language. I find
                inspiration in all kinds of places, and I love bringing those little discoveries
                into the things I create!
              </p>
            </div>
          </div>

          <figure className="about__photo" data-reveal="scale" style={{ '--reveal-delay': '150ms' }}>
            <span className="about__circle about__circle--sage-top" aria-hidden="true" />
            <span className="about__circle about__circle--olive-top" aria-hidden="true" />
            <span className="about__circle about__circle--sage-bottom" aria-hidden="true" />
            <span className="about__circle about__circle--olive-bottom" aria-hidden="true" />
            <div className="about__frame">
              <img src={photo} alt="Melanie holding a red flower in front of a white wall" />
            </div>
          </figure>
        </div>
      </div>
    </main>
  )
}
