import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Close, Expand } from './icons.jsx'

export default function Gallery({ images, title }) {
  const [index, setIndex] = useState(null)
  const closeRef = useRef(null)
  const open = index !== null

  const step = useCallback(
    (direction) =>
      setIndex((current) =>
        current === null ? current : (current + direction + images.length) % images.length,
      ),
    [images.length],
  )

  useEffect(() => {
    if (!open) return undefined
    document.body.classList.add('is-locked')
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIndex(null)
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKeyDown)
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40)
    return () => {
      document.body.classList.remove('is-locked')
      document.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(focusTimer)
    }
  }, [open, step])

  return (
    <div className="gallery">
      <div className="gallery__grid">
        <button
          type="button"
          className="gallery__main"
          onClick={() => setIndex(0)}
          aria-label={`Open photo gallery for ${title}`}
        >
          <img
            src={images[0]}
            alt={`${title} — main view`}
            width="1200"
            height="800"
            fetchpriority="high"
          />
          <span className="gallery__more">
            <Expand size={15} /> View all photos
          </span>
        </button>

        {images.slice(1, 3).map((src, position) => (
          <button
            key={`${src}-${position}`}
            type="button"
            className="gallery__thumb"
            onClick={() => setIndex(position + 1)}
            aria-label={`Open photo ${position + 2} of ${images.length}`}
          >
            <img
              src={src}
              alt={`${title} — view ${position + 2}`}
              width="600"
              height="400"
              loading="lazy"
              decoding="async"
            />
            {position === 1 && images.length > 3 && (
              <span className="gallery__more">+{images.length - 3}</span>
            )}
          </button>
        ))}
      </div>

      {open && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photo viewer`}
        >
          <div className="lightbox__bar">
            <span>{title}</span>
            <span>
              {index + 1} / {images.length}
            </span>
            <button
              ref={closeRef}
              type="button"
              className="lightbox__close"
              onClick={() => setIndex(null)}
              aria-label="Close photo viewer"
            >
              <Close size={18} />
            </button>
          </div>

          <div className="lightbox__stage">
            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              onClick={() => step(-1)}
              aria-label="Previous photo"
            >
              <ArrowLeft size={18} />
            </button>
            <img src={images[index]} alt={`${title} — view ${index + 1}`} />
            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              onClick={() => step(1)}
              aria-label="Next photo"
            >
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="lightbox__strip">
            {images.map((src, position) => (
              <button
                key={`${src}-strip-${position}`}
                type="button"
                className={position === index ? 'is-active' : ''}
                onClick={() => setIndex(position)}
                aria-label={`Show photo ${position + 1}`}
                aria-current={position === index}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
