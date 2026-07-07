function Badge({ label, variant = 'info', size = 'md' }) {
  return (
    <span className={`sb-badge sb-badge--${variant} sb-badge--${size}`}>
      {label}
    </span>
  )
}

export default Badge
