import { useEffect } from 'react'

function Toast({ message, variant = 'info', duration = 4000, onClose }) {
  useEffect(() => {
    if (!duration) return
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
  }, [duration, onClose])

  return (
    <div
      className={`sb-toast sb-toast--${variant}`}
      role="alert"
      aria-live="polite"
    >
      <span className="sb-toast__message">{message}</span>
      <button className="sb-toast__close" onClick={onClose} aria-label="Dismiss notification">
        <span aria-hidden="true">&times;</span>
      </button>
    </div>
  )
}

export default Toast
