import { useCallback, useEffect, useRef, useState } from 'react'
import PropertyCard from './PropertyCard.jsx'
import { ArrowLeft, ArrowRight } from './icons.jsx'

const rtlOf = (element) =>
  element ? window.getComputedStyle(element).direction === 'rtl' : false

export default function FeaturedRail({ properties }) {
  const railRef = useRef(null)
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: 0 })
  const [edges, setEdges] = useState({ start: true, end: false })

  const updateEdges = useCallback(() => {
    const rail = railRef.current
    if (!rail) return
    // In RTL the scroll origin sits at the right edge and scrollLeft runs
    // negative, so compare magnitudes.
    const offset = Math.abs(rail.scrollLeft)
    setEdges({
      start: offset <= 4,
      end: offset + rail.clientWidth >= rail.scrollWidth - 4,
    })
  }, [])

  useEffect(() => {
    updateEdges()
    window.addEventListener('resize', updateEdges)
    return () => window.removeEventListener('resize', updateEdges)
  }, [updateEdges])

  const step = (direction) => {
    const rail = railRef.current
    if (!rail) return
    const card = rail.querySelector('.property-card')
    const distance = card ? card.offsetWidth + 22 : rail.clientWidth * 0.8
    const sign = rtlOf(rail) ? -1 : 1
    rail.scrollBy({ left: direction * distance * sign, behavior: 'smooth' })
  }

  const onPointerDown = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const rail = railRef.current
    if (!rail) return
    drag.current = { active: true, startX: event.clientX, startLeft: rail.scrollLeft, moved: 0 }
    rail.classList.add('is-dragging')
    rail.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event) => {
    if (!drag.current.active) return
    const rail = railRef.current
    if (!rail) return
    const delta = event.clientX - drag.current.startX
    drag.current.moved = Math.max(drag.current.moved, Math.abs(delta))
    rail.scrollLeft = drag.current.startLeft + (rtlOf(rail) ? delta : -delta)
  }

  const endDrag = (event) => {
    if (!drag.current.active) return
    const rail = railRef.current
    drag.current.active = false
    rail?.classList.remove('is-dragging')
    if (rail && event?.pointerId !== undefined && rail.hasPointerCapture?.(event.pointerId)) {
      rail.releasePointerCapture(event.pointerId)
    }
  }

  const onClickCapture = (event) => {
    if (drag.current.moved > 8) {
      event.preventDefault()
      event.stopPropagation()
      drag.current.moved = 0
    }
  }

  const onKeyDown = (event) => {
    const rtl = rtlOf(railRef.current)
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      step(rtl ? -1 : 1)
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      step(rtl ? 1 : -1)
    }
  }

  return (
    <div className={`featured__rail-wrap${edges.end ? '' : ' has-more'}`}>
      <div
        ref={railRef}
        className="featured__rail"
        role="region"
        aria-label="چرخ‌فلک املاک منتخب"
        tabIndex={0}
        onScroll={updateEdges}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
        onKeyDown={onKeyDown}
      >
        {properties.map((property, index) => (
          <PropertyCard key={property.id} property={property} index={index} />
        ))}
      </div>

      <div className="featured__controls" style={{ marginTop: 24 }}>
        <button
          type="button"
          className="icon-btn icon-btn--on-dark"
          onClick={() => step(-1)}
          disabled={edges.start}
          aria-label="املاک قبلی"
        >
          <ArrowLeft size={17} />
        </button>
        <button
          type="button"
          className="icon-btn icon-btn--on-dark"
          onClick={() => step(1)}
          disabled={edges.end}
          aria-label="املاک بعدی"
        >
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  )
}
