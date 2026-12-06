import { useState } from 'react'
import './CaseCarousel.css'

const pad = (n) => String(n).padStart(2, '0')

/**
 * Slide carousel used on project pages. Each item shows "//0N Title", a short
 * description and an image (a grey "coming soon" box until `image` is set).
 * The grey tabs either side are the previous/next slides peeking in.
 * @param {{ items: { title: string, body: string, image?: string|null }[], label: string }} props
 */
export default function CaseCarousel({ items, label }) {
  const [index, setIndex] = useState(0)
  const total = items.length
  const go = (n) => setIndex((n + total) % total)
  const item = items[index]

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') go(index + 1)
    if (e.key === 'ArrowLeft') go(index - 1)
  }

  return (
    <div
      className="carousel"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div className="carousel__card">
        <div className="carousel__slide" key={index} aria-live="polite">
          <h3 className="carousel__title">
            <span className="carousel__num">//{pad(index + 1)}</span> {item.title}
          </h3>
          <p className="carousel__body">{item.body}</p>
        </div>

        <div className="carousel__row">
          <button
            type="button"
            className="carousel__peek carousel__peek--prev"
            onClick={() => go(index - 1)}
            aria-label="Previous slide"
          >
            <span aria-hidden="true">‹</span>
          </button>

          <div className="carousel__frame" key={index}>
            {item.image ? (
              <img className="carousel__image" src={item.image} alt={item.title} />
            ) : (
              <div className="carousel__image carousel__image--empty">
                <span>Screenshot coming soon</span>
              </div>
            )}
          </div>

          <button
            type="button"
            className="carousel__peek carousel__peek--next"
            onClick={() => go(index + 1)}
            aria-label="Next slide"
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>

      <div className="carousel__dots">
        {items.map((it, i) => (
          <button
            key={it.title}
            type="button"
            className={`carousel__dot${i === index ? ' is-active' : ''}`}
            onClick={() => go(i)}
            aria-label={`Slide ${i + 1}: ${it.title}`}
            aria-current={i === index}
          />
        ))}
      </div>
    </div>
  )
}
