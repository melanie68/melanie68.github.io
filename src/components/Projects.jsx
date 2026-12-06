import spotlightBlob from '../assets/spotlight-blob.svg'
import skillDot from '../assets/skill-dot.svg'
import imgImanage from '../assets/project-imanage.png'
import imgDevsuite from '../assets/project-devsuite.png'
import imgLegal from '../assets/project-legal.png'
import arrowCta from '../assets/arrow-cta-white.svg'
import './Projects.css'

// Folder colors, the front layer's offset (in px) and where the screenshot sits
// on the front layer (in px of a 561 × 391 folder) all come from the Figma.
const PROJECTS = [
  {
    title: 'iManage x Microsoft Teams',
    description:
      'Bringing Microsoft Teams conversations into iManage Work Web to make communication easier',
    skills: ['Front-end Development', 'API Integration'],
    href: '#/projects/imanage-teams',
    folder: { back: '#fce491', front: '#ffd545', dx: 16, dy: 19 },
    image: { src: imgImanage, x: 27, y: 59, w: 507, h: 285 },
  },
  {
    title: 'DevSuite MCP Server',
    description:
      'Building a Python-based MCP server with 20 tools to make DevSuite QA testing easier to access and use',
    skills: ['Back-end Development', 'AI Tooling'],
    href: '#/projects/devsuite-mcp',
    folder: { back: '#fea877', front: '#f1743c', dx: 16, dy: 19 },
    image: { src: imgDevsuite, x: 28, y: 58, w: 489, h: 291 },
    flip: true,
  },
  {
    title: 'Designing for Legal Decision-Making',
    description:
      'Conducting user interviews, designing in Figma, and building an interface to simplify Social Security case review',
    skills: ['UI/UX Design', 'User Research', 'Front-end Development'],
    folder: { back: '#cdc791', front: '#88834c', dx: 23, dy: 15 },
    image: { src: imgLegal, x: 23, y: 53, w: 496, h: 309, crop: true },
  },
]

function Folder({ back, front, dx, dy, image, alt, from, href }) {
  return (
    <div
      className="folder"
      data-reveal={from}
      style={{
        '--back': back,
        '--front': front,
        '--dx': dx,
        '--dy': dy,
        aspectRatio: `${561 + dx} / ${391 + dy}`,
      }}
    >
      {/* The whole folder is clickable; the title link is the one for keyboards */}
      {href && <a className="folder__link" href={href} tabIndex={-1} aria-hidden="true" />}
      <span className="folder__layer folder__layer--back" />
      <span className="folder__layer folder__layer--front">
        {image && (
          <img
            className={`folder__img${image.crop ? ' folder__img--crop' : ''}`}
            src={image.src}
            alt={alt}
            loading="lazy"
            style={{
              left: `${(image.x / 561) * 100}%`,
              top: `${(image.y / 391) * 100}%`,
              width: `${(image.w / 561) * 100}%`,
              height: `${(image.h / 391) * 100}%`,
            }}
          />
        )}
      </span>
    </div>
  )
}

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects__inner">
        <h2 className="section-title projects__title" data-reveal>
          <span className="projects__word">
            <img className="projects__blob" src={spotlightBlob} alt="" />
            <span className="projects__word-text">Project</span>
          </span>{' '}
          <span className="projects__nowrap">
            <em>Spotlight</em> <span className="projects__arrows">&gt;&gt;</span>
          </span>
        </h2>

        <ul className="projects__list">
          {PROJECTS.map((project) => (
            <li
              className={`project${project.flip ? ' project--flip' : ''}`}
              key={project.title}
            >
              <Folder
                {...project.folder}
                image={project.image}
                alt={`${project.title} preview`}
                from={project.flip ? 'right' : 'left'}
                href={project.href}
              />

              <div className="project__info" data-reveal style={{ '--reveal-delay': '150ms' }}>
                <h3 className="project__title">
                  {project.href ? <a href={project.href}>{project.title}</a> : project.title}
                </h3>
                <p className="project__description">{project.description}</p>

                <h4 className="project__skills-label">Skills</h4>
                <ul className="project__skills">
                  {project.skills.map((skill) => (
                    <li key={skill}>
                      <img src={skillDot} alt="" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>

                {project.href && (
                  <a className="project__more" href={project.href}>
                    <span>View project</span>
                    <img src={arrowCta} alt="" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
