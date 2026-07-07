function Header({ title = 'Shuttle Booking', user, onMenuToggle }) {
  return (
    <header className="sb-header">
      <div className="sb-header__start">
        <button
          className="sb-header__menu-btn"
          onClick={onMenuToggle}
          aria-label="Toggle sidebar"
        >
          <span className="sb-header__menu-icon" aria-hidden="true" />
        </button>
        <span className="sb-header__logo">{title}</span>
      </div>

      <div className="sb-header__end">
        {user && (
          <div className="sb-header__user">
            <span className="sb-header__user-name">{user.name}</span>
            <div className="sb-header__avatar" aria-hidden="true">
              {user.name?.charAt(0).toUpperCase()}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
