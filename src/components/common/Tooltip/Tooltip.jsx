function Tooltip({ text, position = 'top', children }) {
  return (
    <div className={`sb-tooltip sb-tooltip--${position}`}>
      {children}
      <span className="sb-tooltip__content" role="tooltip">{text}</span>
    </div>
  )
}

export default Tooltip
