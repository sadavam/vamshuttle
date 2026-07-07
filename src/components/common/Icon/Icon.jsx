/**
 * Icon — Google Material Icons wrapper
 *
 * @param {string}  name      - Material icon name e.g. 'home', 'arrow_back', 'check_circle'
 * @param {string}  variant   - 'filled' | 'outlined' | 'round'  (default: 'outlined')
 * @param {string}  size      - 'sm' | 'md' | 'lg' | 'xl'        (default: 'md')
 * @param {string}  color     - 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'inverse' | 'disabled'
 * @param {string}  label     - aria-label for meaningful icons; omit for decorative icons
 *
 * Usage:
 *   <Icon name="home" />
 *   <Icon name="check_circle" variant="filled" color="success" size="lg" />
 *   <Icon name="close" label="Close dialog" />
 */
function Icon({ name, variant = 'outlined', size = 'md', color, label }) {
  const fontClass = {
    filled:   'material-icons',
    outlined: 'material-icons-outlined',
    round:    'material-icons-round',
  }[variant] ?? 'material-icons-outlined'

  const classes = [
    'sb-icon',
    fontClass,
    `sb-icon--${size}`,
    color ? `sb-icon--${color}` : '',
  ].filter(Boolean).join(' ')

  return (
    <span
      className={classes}
      aria-hidden={!label}
      aria-label={label}
      role={label ? 'img' : undefined}
    >
      {name}
    </span>
  )
}

export default Icon
