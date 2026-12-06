import { useState } from 'react'
import quizIcon from '../assets/quiz-icon.svg'
import radio from '../assets/radio.svg'
import arrowNext from '../assets/arrow-next.svg'
import dotDone from '../assets/quiz-dot.svg'
import dotCurrent from '../assets/quiz-dot-current.svg'
import logoDot from '../assets/logo-dot-lg.svg'
import photo from '../assets/about/melanie.jpg'
import './GetToKnow.css'

// Every question is answered by the About Me text (the reveal below / the About page).
// `answer` is the index of the correct option.
const QUESTIONS = [
  {
    prompt: 'Where did I grow up before moving to the U.S.?',
    options: ['Colombia', 'Ecuador', 'Peru'],
    answer: 1,
  },
  {
    prompt: 'How old was I when I moved to the U.S.?',
    options: ['5', '8', '12'],
    answer: 1,
  },
  {
    prompt: 'Where did I do my software engineering internship?',
    options: ['Japan', 'Spain', 'Germany'],
    answer: 2,
  },
  {
    prompt: 'What am I pursuing at Northwestern alongside Computer Science?',
    options: ['A Business minor', 'The Segal Design Certificate', 'A Music minor'],
    answer: 1,
  },
  {
    prompt: 'What do you think I’m most likely to be doing when I’m not coding?',
    options: ['Making a new playlist', 'Learning a new language', 'Journaling'],
    answer: 1,
  },
]

// Orange highlights in the bio, as in the Figma
const Hi = ({ children }) => <strong className="quiz__hi">{children}</strong>

// Shown on the final "who I am" slide (Figma 181:173)
const ABOUT_ME = [
  <>
    My journey has always been shaped by{' '}
    <Hi>curiosity and a willingness to explore the unfamiliar</Hi>. I immigrated to the U.S.
    from Ecuador when I was eight, growing up between languages and cultures and learning to
    find my place in new environments. Years later, that same curiosity took me to Germany for
    a software engineering internship, where I challenged myself to{' '}
    <Hi>
      step outside my comfort zone, become more independent, and embrace a different
      perspective.
    </Hi>
  </>,
  <>
    These experiences have shaped the way I see the world and approach design. I’m fascinated
    by how people interact with the things around them and how technology can make those
    experiences more <Hi>intuitive, accessible, and meaningful.</Hi> I love turning ideas into
    something real, something <Hi>people can see, click, and interact with.</Hi> That’s what
    drew me to the intersection of computer science and design at Northwestern, where I study
    Computer Science and pursue the Segal Design Certificate in Digital Design Development.
  </>,
]

function Progress({ current, total, done }) {
  return (
    <div
      className="quiz__progress"
      role="img"
      aria-label={done ? `Finished all ${total} questions` : `Question ${current + 1} of ${total}`}
    >
      <span className="quiz__dots" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => {
          // Answered = orange, current = the larger ring, still to come = small ring
          if (!done && i === current) {
            return <img key={i} className="quiz__dot quiz__dot--current" src={dotCurrent} alt="" />
          }
          if (done || i < current) {
            return <img key={i} className="quiz__dot" src={dotDone} alt="" />
          }
          return <span key={i} className="quiz__dot quiz__dot--todo" />
        })}
      </span>
      <span className="quiz__count" aria-hidden="true">
        {done ? total : current + 1}/{total}
      </span>
    </div>
  )
}

export default function GetToKnow() {
  const [index, setIndex] = useState(0)
  const [picks, setPicks] = useState(() => QUESTIONS.map(() => null))
  const [finished, setFinished] = useState(false)

  const total = QUESTIONS.length
  const question = QUESTIONS[index]
  const isLast = index === total - 1
  const picked = picks[index]
  const hasPicked = picked !== null

  const score = QUESTIONS.filter((q, i) => picks[i] === q.answer).length

  // Lock the answer after the first pick, since picking shows the correct one.
  const choose = (optionIndex) => {
    if (hasPicked) return
    setPicks((prev) => prev.map((v, n) => (n === index ? optionIndex : v)))
  }

  const next = () => (isLast ? setFinished(true) : setIndex(index + 1))

  const restart = () => {
    setIndex(0)
    setPicks(QUESTIONS.map(() => null))
    setFinished(false)
  }

  const optionClass = (i) => {
    const classes = ['quiz__option']
    if (picked === i) classes.push('is-selected')
    // after a pick, the right answer is highlighted too
    if (hasPicked && i === question.answer) classes.push('is-answer')
    if (hasPicked) classes.push('is-locked')
    return classes.join(' ')
  }

  // CORRECT / INCORRECT label shown on the right of an option (Figma 180:72)
  const markFor = (i) => {
    if (!hasPicked) return null
    if (picked === i) return i === question.answer ? 'Correct' : 'Incorrect'
    if (i === question.answer) return 'Correct'
    return null
  }

  return (
    <section className="know" id="about">
      <div className="container">
        <h2 className="section-title know__title" data-reveal>
          Get to Know{' '}
          <span className="know__logo">
            <img className="know__logo-dot" src={logoDot} alt="" />
            <span className="know__logo-text">melanie.</span>
          </span>
        </h2>
        <p className="know__intro" data-reveal style={{ '--reveal-delay': '100ms' }}>Think you can guess a few things about me?</p>

        <div className="quiz" data-reveal="scale" style={{ '--reveal-delay': '150ms' }}>
          <div className={`quiz__card${finished ? ' quiz__card--reveal' : ''}`}>
            {finished ? (
              <div className="reveal" aria-live="polite">
                <div className="reveal__copy">
                  <h3 className="reveal__title">
                    Hi, I am <span className="reveal__name">Melanie!</span>
                  </h3>
                  <div className="reveal__bio">
                    {ABOUT_ME.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="reveal__footer">
                    <p className="reveal__score">
                      You got <strong>{score}</strong> of {total} right
                    </p>
                    <button type="button" className="quiz__skip reveal__again" onClick={restart}>
                      Play again
                    </button>
                  </div>
                </div>

                <figure className="reveal__photo">
                  <span className="reveal__circle reveal__circle--sage-top" aria-hidden="true" />
                  <span className="reveal__circle reveal__circle--olive-top" aria-hidden="true" />
                  <span className="reveal__circle reveal__circle--sage-bottom" aria-hidden="true" />
                  <span className="reveal__circle reveal__circle--olive-bottom" aria-hidden="true" />
                  <div className="reveal__frame">
                    <img src={photo} alt="Melanie holding a red flower in front of a white wall" />
                  </div>
                </figure>
              </div>
            ) : (
              <>
                <div className="quiz__header">
                  <img className="quiz__icon" src={quizIcon} alt="" />
                  <h3 className="quiz__question">{question.prompt}</h3>
                  <Progress current={index} total={total} />
                </div>

                <div className="quiz__options" role="radiogroup" aria-label={question.prompt}>
                  {question.options.map((option, i) => (
                    <label key={option + i} className={optionClass(i)}>
                      <input
                        type="radio"
                        name={`question-${index}`}
                        checked={picked === i}
                        disabled={hasPicked && picked !== i}
                        onChange={() => choose(i)}
                      />
                      <img src={radio} alt="" />
                      {picked === i && <span className="quiz__radio-dot" aria-hidden="true" />}
                      <span>{option}</span>
                      {markFor(i) && <span className="quiz__mark">{markFor(i)}</span>}
                    </label>
                  ))}
                </div>

                {/* the CORRECT / INCORRECT labels say it visually; this announces it */}
                <p className="quiz__sr" aria-live="polite">
                  {hasPicked &&
                    (picked === question.answer
                      ? 'Correct!'
                      : `Incorrect. The answer is ${question.options[question.answer]}.`)}
                </p>

                <div className="quiz__actions">
                  <button type="button" className="quiz__skip" onClick={() => setFinished(true)}>
                    Skip to end
                  </button>
                  <button
                    type="button"
                    className="quiz__next"
                    onClick={next}
                    disabled={!hasPicked}
                    aria-label={isLast ? 'Finish' : 'Next question'}
                  >
                    <img src={arrowNext} alt="" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
