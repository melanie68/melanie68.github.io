import { useState } from 'react'
import './Values.css'

const VALUES = [
  {
    number: '01',
    title: 'Creativity',
    color: 'var(--butter)',
    body: (
      <>
        I enjoy the creative process of making things, from exploring an idea on
        my own to collaborating with others and{' '}
        <strong>discovering what we can create together.</strong>
      </>
    ),
  },
  {
    number: '02',
    title: 'Empathy',
    color: 'var(--sage)',
    body: (
      <>
        Behind every feature is a person using it. I want what I build to{' '}
        <strong>feel intuitive, thoughtful,</strong> and{' '}
        <strong>accessible,</strong> while keeping{' '}
        <strong>the person using it at the center of the experience.</strong>
      </>
    ),
  },
  {
    number: '03',
    title: 'Problem-Solving',
    color: 'var(--gold)',
    tall: true,
    body: 'I enjoy taking a messy problem, breaking it down, and figuring out a solution that actually works.',
  },
  {
    number: '04',
    title: 'Growth',
    color: 'var(--olive)',
    dark: true,
    tall: true,
    body: 'I don’t expect myself to know everything. I’d rather be willing to learn than pretend I already do.',
  },
]

function ValueCard({ value, index }) {
  // Hover/focus flips the card in CSS. Tapping flips it on touch screens.
  const [flipped, setFlipped] = useState(false)

  return (
    <li className="value" data-reveal style={{ '--reveal-delay': `${(index % 2) * 120}ms` }}>
      <div
        className={[
          'value__card',
          value.tall ? 'value__card--tall' : '',
          value.dark ? 'value__card--dark' : '',
          flipped ? 'is-flipped' : '',
        ].join(' ')}
        style={{ '--card-bg': value.color }}
        tabIndex={0}
        onClick={() => setFlipped((f) => !f)}
      >
        <div className="value__inner">
          <div className="value__face value__face--front">
            <span className="value__number">{value.number} /</span>
            <h3 className="value__title">{value.title}</h3>
          </div>
          <div className="value__face value__face--back">
            <p className="value__body">{value.body}</p>
          </div>
        </div>
      </div>
    </li>
  )
}

export default function Values() {
  return (
    <section className="values" id="philosophy">
      <div className="container">
        <h2 className="section-title" data-reveal>
          Good Design Makes Things <em>Click</em>
        </h2>
        <p className="values__intro" data-reveal style={{ '--reveal-delay': '100ms' }}>
          I like creating things that are thoughtful, intuitive, and a little
          unexpected. For me,{' '}
          <strong>design is where creativity meets problem solving.</strong> It’s
          about understanding people, exploring ideas, and turning them into
          experiences that feel as good to use as they do to look at.
        </p>

        <ul className="values__grid">
          {VALUES.map((value, i) => (
            <ValueCard key={value.number} value={value} index={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}
