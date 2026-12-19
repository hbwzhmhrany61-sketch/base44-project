import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Close } from './icons.jsx'

export default function Modal({ open, onClose, title, lead, children }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    document.body.classList.add('is-locked')
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40)
    return () => {
      document.body.classList.remove('is-locked')
      document.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(focusTimer)
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div
      className="modal"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="modal__panel" role="dialog" aria-modal="true" aria-label={title}>
        <button
          ref={closeRef}
          type="button"
          className="modal__close"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <Close size={18} />
        </button>
        <div className="modal__head">
          <h2 className="modal__title">{title}</h2>
          {lead && <p className="modal__lead">{lead}</p>}
        </div>
        {children}
      </div>
    </div>,
    document.body,
  )
}
