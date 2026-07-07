function Button({
  label,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  iconPosition = 'left',
  onClick,
}) {
  const classes = [
    'sb-button',
    `sb-button--${variant}`,
    `sb-button--${size}`,
    loading ? 'sb-button--loading' : '',
    disabled ? 'sb-button--disabled' : '',
    fullWidth ? 'sb-button--full-width' : '',
  ].filter(Boolean).join(' ')

  return (
    <button
      className={classes}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading}
      onClick={onClick}
    >
      {loading && <span className="sb-button__spinner" aria-hidden="true" />}
      {icon && iconPosition === 'left' && (
        <span className="sb-button__icon" aria-hidden="true">{icon}</span>
      )}
      <span className="sb-button__label">{label}</span>
      {icon && iconPosition === 'right' && (
        <span className="sb-button__icon" aria-hidden="true">{icon}</span>
      )}
    </button>
  )
}

export default Button
