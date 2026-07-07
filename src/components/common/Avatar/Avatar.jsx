function Avatar({ name, src, size = 'md' }) {
  const initials = name
    ?.split(' ')
    .map((n) => n.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('')

  return (
    <div className={`sb-avatar sb-avatar--${size}`} aria-label={name} title={name}>
      {src ? (
        <img className="sb-avatar__image" src={src} alt={name} />
      ) : (
        <span className="sb-avatar__initials" aria-hidden="true">{initials}</span>
      )}
    </div>
  )
}

export default Avatar
