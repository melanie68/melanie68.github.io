import { useState } from 'react'
import { EMAIL } from '../data/contact'
import './SayHi.css'

// The site is static (GitHub Pages), so "Send" opens the visitor's email app
// with a message to Melanie already filled in.
export default function SayHi() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    const subject = `Hi from ${name.trim()}`
    const body = `${message.trim()}\n\n— ${name.trim()}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <main className="sayhi">
      <div className="sayhi__inner">
        <div className="sayhi__copy">
          <h1 className="sayhi__title" data-reveal>
            Let’s build something <em>bright!</em>
          </h1>
          <p className="sayhi__lead" data-reveal style={{ '--reveal-delay': '120ms' }}>
            I’m open to software engineering roles and always happy to talk about front-end,
            full-stack, or human centered projects
          </p>
        </div>

        <div className="sayhi__bubble" data-reveal="scale" style={{ '--reveal-delay': '150ms' }}>
          {sent ? (
            <div className="sayhi__thanks" role="status">
              <p className="sayhi__thanks-title">Thanks, {name.trim()}!</p>
              <p>
                Your email app should have opened with your message ready to send. If it didn’t,
                you can reach me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </p>
              <button type="button" className="sayhi__send" onClick={() => setSent(false)}>
                Write another
              </button>
            </div>
          ) : (
            <form className="sayhi__form" onSubmit={onSubmit}>
              <label className="sayhi__label" htmlFor="sayhi-name">
                Name:
              </label>
              <input
                id="sayhi-name"
                className="sayhi__input"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <label className="sayhi__label" htmlFor="sayhi-message">
                Message:
              </label>
              <textarea
                id="sayhi-message"
                className="sayhi__input sayhi__input--area"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />

              <button type="submit" className="sayhi__send">
                Send
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}
