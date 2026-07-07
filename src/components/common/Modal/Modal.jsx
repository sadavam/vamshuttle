import { useEffect } from 'react'

function Modal({ isVisible = false, title, size = 'md', onClose, children }) {
  useEffect(() => {
    if (!isVisible) return
    const onKeyDown = (e) => { if (e.key === 'Escape') onClose?.() }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isVisible, onClose])

  if (!isVisible) return null

  return (
    <div className="sb-modal" role="dialog" aria-modal="true" aria-labelledby="sb-modal-title">
      <div className="sb-modal__overlay" onClick={onClose} aria-hidden="true" />
      <div className={`sb-modal__dialog sb-modal__dialog--${size}`}>
        <div className="sb-modal__header">
          <h2 id="sb-modal-title" className="sb-modal__title">{title}</h2>
          <button className="sb-modal__close" onClick={onClose} aria-label="Close modal">
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <div className="sb-modal__body">{children}</div>
      </div>
    </div>
  )
}

export default Modal
