import { useRef, useState } from 'react'
import CaseContents from '../components/CaseContents'
import CaseCarousel from '../components/CaseCarousel'
import heroShot from '../assets/imanage/hero-screenshot.png'
import playCircle from '../assets/imanage/play-circle.svg'
import playTriangle from '../assets/imanage/play-triangle.svg'
import stackArrows from '../assets/imanage/stack-arrows.svg'
import './case-study.css'
import './ImanageTeams.css'

// Drop the demo video at public/videos/imanage-demo.mp4 and it will play here.
const DEMO_VIDEO = `${import.meta.env.BASE_URL}videos/imanage-demo.mp4`

const TAGS = ['React', 'TypeScript', 'Node.js', 'Microsoft Graph API']

const CONTENTS = [
  { id: 'overview', label: 'Overview' },
  { id: 'role', label: 'Role' },
  { id: 'features', label: 'Features' },
  { id: 'tech-stack', label: 'Tech Stack' },
  { id: 'takeaways', label: 'Takeaways' },
]

// TODO: add a screenshot for each feature: import it and set `image`.
const FEATURES = [
  {
    title: 'Making Conversations Accessible',
    body: 'Built the Communications panel, allowing users to access Microsoft Teams conversations directly alongside their matters and documents.',
    image: null,
  },
  {
    title: 'Connecting Matters and Conversations',
    body: 'Implemented the key-pair logic linking iManage matters to their associated Teams channels, keeping conversations connected to the right case files.',
    image: null,
  },
  {
    title: 'Creating Channels Within a Matter',
    body: 'Implemented two ways to connect conversations to a matter: linking an existing Teams conversation or creating a new one. Added permission-based user retrieval to ensure users could only add colleagues authorized to access the matter.',
    image: null,
  },
  {
    title: 'Expanding Search to Conversations',
    body: 'Extended iManage Work Web’s existing Search feature to include Microsoft Teams messages, allowing users to find relevant conversations alongside documents and files.',
    image: null,
  },
]

// Architecture, top to bottom. `link` is the label on the arrow below a layer.
// The Node.js and Microsoft Graph API titles aren't in the Figma; edit if needed.
const LAYERS = [
  {
    title: 'React • TypeScript',
    body: 'User interactions and frontend logic',
    tone: 'orange',
    link: 'Requests and responses',
  },
  {
    title: 'Node.js',
    body: 'Request forwarding + Response transformation',
    tone: 'olive',
    link: 'Microsoft Graph API calls',
  },
  {
    title: 'Microsoft Graph API',
    body: 'Teams data and operations',
    tone: 'butter',
    link: '',
  },
  {
    title: 'Microsoft Teams',
    body: 'Channels · Conversations · Participants',
    tone: 'gold',
    big: true,
  },
]

/* ---------- Watch demo pop-up ---------- */
function DemoDialog({ dialogRef, open, onClosed }) {
  const [missing, setMissing] = useState(false)

  const close = () => {
    dialogRef.current?.querySelector('video')?.pause()
    dialogRef.current?.close()
  }

  return (
    <dialog
      ref={dialogRef}
      className="demo"
      aria-label="Microsoft Teams Integration demo"
      onClick={(e) => e.target === e.currentTarget && close()}
      onClose={onClosed}
    >
      <div className="demo__inner">
        <button type="button" className="demo__close" onClick={close} aria-label="Close demo">
          ✕
        </button>
        {missing ? (
          <div className="demo__empty">
            <p className="demo__empty-title">Demo coming soon</p>
            <p>A walkthrough video of the integration will live here.</p>
          </div>
        ) : (
          // Only mounted while open, so the file loads (or reports missing) on demand
          open && (
            <video
              className="demo__video"
              src={DEMO_VIDEO}
              controls
              autoPlay
              playsInline
              preload="metadata"
              onError={() => setMissing(true)}
            />
          )
        )}
      </div>
    </dialog>
  )
}

export default function ImanageTeams() {
  const demoRef = useRef(null)
  const [demoOpen, setDemoOpen] = useState(false)
  const openDemo = () => {
    setDemoOpen(true)
    demoRef.current?.showModal()
  }

  return (
    <main className="case case--imanage">
      {/* ---- Hero ---- */}
      <header className="case-hero case-hero--imanage" id="project-top">
        <div className="case-hero__folder" data-reveal>
          {/* The folder tab holds the company and date */}
          <p className="case-hero__tab">
            iMANAGE <span className="case-hero__meta-dot" aria-hidden="true" /> SUMMER 2026
          </p>
          <div className="case-hero__body">
            <h1 className="case-hero__title">Microsoft Teams Integration</h1>
            <ul className="case-hero__tags" aria-label="Tech used">
              {TAGS.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="case-hero__panel" data-reveal="scale" style={{ '--reveal-delay': '150ms' }}>
          <div className="case-hero__shot">
            <img src={heroShot} alt="The Communications panel showing Teams channels inside an iManage matter" />
          </div>
          <button type="button" className="case-hero__demo" onClick={openDemo}>
            <span className="case-hero__play" aria-hidden="true">
              <img src={playCircle} alt="" />
              <img className="case-hero__play-tri" src={playTriangle} alt="" />
            </span>
            Watch demo
          </button>
        </div>
      </header>

      <DemoDialog dialogRef={demoRef} open={demoOpen} onClosed={() => setDemoOpen(false)} />

      <div className="case__layout">
        <div className="case__content">
          {/* ---- 01 Overview ---- */}
          <section className="case-section" id="overview">
            <h2 className="case-title" data-reveal>
              Bringing <em className="tone-orange">Legal Work</em> &amp; Conversations Together
            </h2>
            <div className="case-text" data-reveal>
              <p>
                In legal environments, a single case can involve hundreds of documents, multiple
                people, and countless conversations.
              </p>
              <p>
                iManage Work Web gives legal teams a centralized place to manage documents and case
                files (called matters), but conversations often happen separately in Microsoft
                Teams. This meant users had to switch between platforms to keep their work and
                communication in sync.
              </p>
            </div>
            <div className="case-card case-card--orange" data-reveal>
              <h3 className="case-card__label">// The opportunity</h3>
              <p>
                We wanted to give users a more connected workflow by bringing Microsoft Teams into
                iManage Work Web, allowing them to access conversations and collaborate directly
                alongside their matters and documents.
              </p>
            </div>
          </section>

          {/* ---- 02 Role ---- */}
          <section className="case-section" id="role">
            <h2 className="case-title" data-reveal>
              Turning <em className="tone-olive">User Needs</em> Into Features
            </h2>
            <p className="case-text" data-reveal>
              I collaborated with another software engineering intern and the UI/UX team,
              participating in user interviews and refining the integration through daily standups,
              sprint reviews, and feedback.
            </p>
            <div className="case-card case-card--olive" data-reveal>
              <h3 className="case-card__label">&gt;&gt; Primary Focus</h3>
              <p>
                I translated user needs and design decisions into working features through frontend
                development and API integration.
              </p>
            </div>
          </section>

          {/* ---- 03 Features ---- */}
          <section className="case-section" id="features">
            <h2 className="case-title" data-reveal>
              Bringing the <em className="tone-gold">Integration</em> to Life
            </h2>
            <p className="case-text" data-reveal>
              Select a feature to explore below...
            </p>
            <div data-reveal="scale">
              <CaseCarousel items={FEATURES} label="Features" />
            </div>
          </section>

          {/* ---- 04 Tech stack ---- */}
          <section className="case-section" id="tech-stack">
            <h2 className="case-title" data-reveal>
              <span className="tone-orange">Connecting</span> iManage &amp; Microsoft Teams
            </h2>
            <ol className="stack" aria-label="How a request travels from iManage to Teams">
              {LAYERS.map((layer, i) => (
                <li key={layer.title} data-reveal style={{ '--reveal-delay': `${i * 90}ms` }}>
                  <div className={`stack__layer stack__layer--${layer.tone}${layer.big ? ' stack__layer--big' : ''}`}>
                    <p className="stack__title">{layer.title}</p>
                    <p className="stack__body">{layer.body}</p>
                  </div>
                  {i < LAYERS.length - 1 && (
                    <div className="stack__link" aria-hidden={!layer.link}>
                      <img className="stack__arrows" src={stackArrows} alt="" />
                      {layer.link && <span className="stack__link-label">{layer.link}</span>}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </section>

          {/* ---- 05 Takeaways ---- */}
          <section className="case-section" id="takeaways">
            <h2 className="case-title" data-reveal>
              Things That <em className="tone-olive">Clicked</em>
            </h2>
            <div className="case-card case-card--olive case-card--big" data-reveal>
              <h3 className="case-card__heading">Working in a large codebase</h3>
              {/* TODO: write this takeaway */}
              <p>
                Placeholder: what you learned from finding your way around a large, established
                codebase and shipping changes into it.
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
