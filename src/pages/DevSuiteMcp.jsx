import { useRef, useState } from 'react'
import CaseContents from '../components/CaseContents'
import heroShot from '../assets/devsuite/hero-screenshot.png'
import arrow from '../assets/devsuite/arrow.svg'
import inAction from '../assets/devsuite/in-action.png'
import notes1 from '../assets/devsuite/notes-1.jpg'
import notes2 from '../assets/devsuite/notes-2.jpg'
import notes3 from '../assets/devsuite/notes-3.jpg'
import './case-study.css'
import './DevSuiteMcp.css'

const TAGS = ['Back-end', 'Python', 'Claude MCP']

const CONTENTS = [
  { id: 'overview', label: 'Overview' },
  { id: 'role', label: 'Role' },
  { id: 'integration', label: 'Integration' },
  { id: 'documentation', label: 'Documentation' },
  { id: 'takeaways', label: 'Takeaways' },
]

// Two example tools inside the MCP Server box of the diagram
const TOOLS = ['get_project', 'query_template']

// Pages from my notebook: the DevSuite API reference I wrote while building the server
const NOTES = [
  {
    src: notes1,
    caption: 'MCP Inspector notes',
    alt: 'Handwritten notes: security reminders, then MCP Inspector notes on the parameters for get_project, browse_template_library and query_template, including which are required and the valid folder IDs.',
  },
  {
    src: notes2,
    caption: 'Tool parameters + bugs',
    alt: 'Handwritten notes: parameters for get_template_field, browse_task_folders and query_task, valid task folder IDs, and a list of current bugs to fix.',
  },
  {
    src: notes3,
    caption: 'query_templates format',
    alt: 'Handwritten notes: the query_templates parameters (project_id, names, folder path starting at the root Test Library) and the query format with name, op and choice.',
  },
]

/* Notebook pages stacked in a pile: arrows flip through them, click the top one to read it */
function NotesGallery() {
  const dialogRef = useRef(null)
  const [top, setTop] = useState(0)
  const [open, setOpen] = useState(null)
  const total = NOTES.length

  const flip = (d) => setTop((i) => (i + d + total) % total)
  const show = () => {
    setOpen(top)
    dialogRef.current?.showModal()
  }
  const step = (d) => setOpen((i) => (i + d + total) % total)
  const close = () => dialogRef.current?.close()
  const page = open === null ? null : NOTES[open]

  return (
    <>
      <div className="notes">
        {NOTES.map((note, i) => {
          const pos = (i - top + total) % total
          return (
            <button
              key={note.caption}
              type="button"
              className="notes__page"
              data-pos={pos}
              onClick={show}
              tabIndex={pos === 0 ? 0 : -1}
              aria-hidden={pos !== 0}
              aria-label={`Open notebook page ${i + 1}: ${note.caption}`}
            >
              <img src={note.src} alt={pos === 0 ? note.alt : ''} loading="lazy" />
            </button>
          )
        })}
      </div>

      <div className="notes__controls">
        <button type="button" className="notes__arrow" onClick={() => flip(-1)} aria-label="Previous page">
          ‹
        </button>
        <p className="notes__label" aria-live="polite">
          {NOTES[top].caption} · {top + 1}/{total}
        </p>
        <button type="button" className="notes__arrow" onClick={() => flip(1)} aria-label="Next page">
          ›
        </button>
      </div>
      <p className="notes__hint">Click the page to read it</p>

      <dialog
        ref={dialogRef}
        className="notes-view"
        aria-label="Notebook page"
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        onClose={() => {
          if (open !== null) setTop(open)
          setOpen(null)
        }}
      >
        {page && (
          <figure className="notes-view__inner">
            <button type="button" className="notes-view__close" onClick={close} aria-label="Close">
              ✕
            </button>
            <img src={page.src} alt={page.alt} />
            <figcaption className="notes-view__bar">
              <button type="button" onClick={() => step(-1)} aria-label="Previous page">
                ‹
              </button>
              <span>
                {page.caption} · {open + 1}/{NOTES.length}
              </span>
              <button type="button" onClick={() => step(1)} aria-label="Next page">
                ›
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  )
}

function Arrow({ dir }) {
  return <img className={`flow__arrow flow__arrow--${dir}`} src={arrow} alt="" />
}

/* QA Engineers -> MCP Server (with Claude beside it) -> DevSuite API */
function McpFlow() {
  return (
    <figure className="flow" aria-label="How a question travels from QA engineers to the DevSuite API">
      <div className="flow__block" data-reveal>
        <p className="flow__title">QA Engineers</p>
        <p className="flow__body">Ask a question: “How many tasks have been assigned to [Name]”</p>
      </div>

      <div className="flow__down" aria-hidden="true">
        <Arrow dir="down" />
      </div>

      <div className="flow__middle" data-reveal style={{ '--reveal-delay': '100ms' }}>
        {/* Claude sits left of the server, talking to it both ways */}
        <div className="flow__side">
          <div className="flow__claude">Claude</div>
          <div className="flow__swap" aria-hidden="true">
            <Arrow dir="right" />
            <Arrow dir="left" />
          </div>
        </div>

        <div className="flow__server">
          <p className="flow__server-title">MCP Server</p>
          <p className="flow__server-sub">20 read-only tools for DevSuite</p>
          <ul className="flow__tools">
            {TOOLS.map((tool) => (
              <li className="flow__tool" key={tool}>
                <span className="flow__tool-label">Tool</span>
                <code className="flow__tool-name">{tool}</code>
                <span className="flow__chips" aria-label="each tool has a schema and a function">
                  <span>schema</span>
                  <span>fn</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flow__down" aria-hidden="true">
        <Arrow dir="down" />
      </div>

      <div className="flow__block" data-reveal style={{ '--reveal-delay': '200ms' }}>
        <p className="flow__title">DevSuite API</p>
        <p className="flow__body">QA Tasks, templates, query</p>
      </div>
    </figure>
  )
}

export default function DevSuiteMcp() {
  return (
    <main className="case case--devsuite">
      {/* ---- Hero ---- */}
      <header className="case-hero case-hero--devsuite" id="project-top">
        <div className="case-hero__folder" data-reveal>
          <p className="case-hero__tab">
            iMANAGE <span className="case-hero__meta-dot" aria-hidden="true" /> SUMMER 2026
          </p>
          <div className="case-hero__body">
            <h1 className="case-hero__title">DevSuite MCP Server</h1>
            <ul className="case-hero__tags" aria-label="Tech used">
              {TAGS.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="case-hero__panel" data-reveal="scale" style={{ '--reveal-delay': '150ms' }}>
          <div className="case-hero__shot">
            <img src={heroShot} alt="Claude's plugin search showing the DevSuite MCP tools inside iManage" />
          </div>
        </div>
      </header>

      <div className="case__layout">
        <div className="case__content">
          {/* ---- 01 Overview ---- */}
          <section className="case-section" id="overview">
            <h2 className="case-title" data-reveal>
              The Challenge of <em className="tone-olive">Managing QA Tasks</em> in DevSuite
            </h2>
            <p className="case-text" data-reveal>
              The QA team used DevSuite to manage testing tasks, assignments, and workloads across
              projects. However, its outdated interface made finding information difficult, often
              requiring multiple windows and manual searches to locate tasks and track
              responsibilities.
            </p>
            <div className="case-card case-card--olive" data-reveal>
              <h3 className="case-card__label">// The opportunity</h3>
              <p>
                After meeting with the QA team, I saw an opportunity to make DevSuite data more
                accessible through Claude, allowing engineers to retrieve information and explore
                workloads using natural language.
              </p>
            </div>
          </section>

          {/* ---- 02 Role ---- */}
          <section className="case-section" id="role">
            <h2 className="case-title" data-reveal>
              Making DevSuite <em className="tone-gold">Data Accessible</em> Through Claude
            </h2>
            <div className="case-text" data-reveal>
              <p>
                I collaborated with another software engineering intern and the QA team to
                understand testing workflows and develop an AI-powered integration.
              </p>
              <p>
                Together, we connected Claude skills with the MCP server to support task creation
                and streamline QA processes.
              </p>
            </div>
            <div className="case-card case-card--gold" data-reveal>
              <h3 className="case-card__label">&gt;&gt; Primary Focus</h3>
              <p>
                I developed a Python-based MCP server with 20 read-only tools, integrating the
                DevSuite API to retrieve, filter, and organize QA data through Claude’s
                natural-language interface.
              </p>
            </div>
          </section>

          {/* ---- 03 Integration ---- */}
          <section className="case-section" id="integration">
            <h2 className="case-title" data-reveal>
              <em className="tone-orange">Engineering</em> the MCP Server
            </h2>

            <h3 className="case-subhead" data-reveal>
              ## System Architecture
            </h3>
            <div className="case-text case-text--tight" data-reveal>
              <p>
                The integration connects DevSuite’s API to Claude through a Python-based MCP
                server. The server exposes 20 read-only tools that allow QA engineers to retrieve
                and filter testing data through natural-language requests.
              </p>
              <p>
                I used MCP Inspector to test individual tools and validate their responses before
                working with the QA team on implementation.
              </p>
            </div>

            <McpFlow />

            <h3 className="case-subhead" data-reveal>
              ## Results and Impact
            </h3>
            <p className="case-text case-text--tight" data-reveal>
              The MCP server gave the QA team an easier way to access DevSuite data through
              Claude, making it possible to retrieve tasks, filter assignments, and explore
              workloads using natural language. The integration also supported structured QA task
              creation through CSV exports.
            </p>

            <h3 className="case-subhead" data-reveal>
              ## The Integration in Action
            </h3>
            <p className="case-text case-text--tight" data-reveal>
              Below are examples of Claude interacting with DevSuite data, retrieving task
              information, filtering results, and generating structured QA task outputs.
            </p>
            <div data-reveal="scale">
              <figure className="ds-action">
                <img
                  src={inAction}
                  alt="Claude answering “how many tasks does Jane Thao have assigned across all projects”: 11 tasks, 9 still open, broken down by project and status."
                  loading="lazy"
                />
              </figure>
            </div>
          </section>

          {/* ---- 04 Documentation ---- */}
          <section className="case-section" id="documentation">
            <h2 className="case-title" data-reveal>
              <em className="tone-olive">Documenting</em> the DevSuite API
            </h2>
            <p className="case-text" data-reveal>
              While developing the integration, I found that DevSuite’s existing API documentation
              was difficult to navigate and understand. This created an additional challenge when
              identifying endpoints, understanding available fields, and determining how different
              data types interacted.
            </p>

            {/* Cream card over an olive one, offset like stacked papers */}
            <div className="ds-docs" data-reveal="scale">
              <div className="ds-docs__card">
                <h3 className="case-subhead case-subhead--olive">// My Own Documentation</h3>
                <div className="ds-docs__text">
                  <p>
                    I organized endpoints, field structures, and data relationships into a custom
                    developer reference.
                  </p>
                  <p>
                    I also documented how future developers could extend the MCP server with write
                    tools once the necessary API capabilities became available.
                  </p>
                </div>
                <NotesGallery />
              </div>
            </div>
          </section>

          {/* ---- 05 Takeaways ---- */}
          <section className="case-section" id="takeaways">
            <h2 className="case-title" data-reveal>
              Things That <em className="tone-gold">Clicked</em>
            </h2>
            <div className="case-card case-card--gold case-card--big" data-reveal>
              <h3 className="case-card__heading">Exploring New Technologies</h3>
              <p>
                I had never worked with Model Context Protocol (MCP) before this project. Learning
                how MCP servers connect AI assistants to external tools and APIs introduced me to a
                new way of building AI-powered integrations.
              </p>
            </div>
          </section>
        </div>

        <aside className="case__aside">
          <CaseContents items={CONTENTS} />
        </aside>
      </div>
    </main>
  )
}
