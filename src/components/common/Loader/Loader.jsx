function Loader({ size = 'md', label = 'Loading...' }) {
  return (
    <div className={`sb-loader sb-loader--${size}`} role="status" aria-busy="true">
      <span className="sb-loader__spinner" aria-hidden="true" />
      <span className="sb-loader__label">{label}</span>
    </div>
  )
}

export default Loader
