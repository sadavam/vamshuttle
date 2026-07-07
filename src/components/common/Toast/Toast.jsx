function Toast({ message, variant = 'info', onClose }) {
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
