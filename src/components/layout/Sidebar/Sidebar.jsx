function Sidebar({ navItems = [], collapsed = false, onCollapse, onNavigate, user, onLogout }) {
  return (
    <aside className={`sb-sidebar${collapsed ? ' sb-sidebar--collapsed' : ''}`}>
      {/* Top bar with user info and toggle */}
      <div className="sb-sidebar__top">
        {user && (
          <div className="sb-sidebar__user">
            <div className="sb-sidebar__user-avatar">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            {!collapsed && (
              <div className="sb-sidebar__user-info">
                <span className="sb-sidebar__user-name">{user.name}</span>
                <span className="sb-sidebar__user-email">{user.email}</span>
              </div>
            )}
          </div>
        )}
        <button
          className="sb-sidebar__toggle"
          onClick={onCollapse}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <span className="sb-sidebar__toggle-icon" aria-hidden="true" />
        </button>
      </div>

      <nav className="sb-sidebar__nav" aria-label="Main navigation">
        <ul className="sb-sidebar__nav-list">
          {navItems.map((item) => (
            <li key={item.path} className="sb-sidebar__nav-item">
              <button
                className={`sb-sidebar__nav-link${item.active ? ' sb-sidebar__nav-link--active' : ''}`}
                aria-current={item.active ? 'page' : undefined}
                onClick={() => onNavigate?.(item.path)}
              >
                {item.icon && (
                  <span className="sb-sidebar__nav-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                )}
                {!collapsed && (
                  <span className="sb-sidebar__nav-label">{item.label}</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Logout */}
      {onLogout && (
        <div className="sb-sidebar__footer">
          <button
            className="sb-sidebar__nav-link"
            onClick={onLogout}
            aria-label="Logout"
          >
            <span className="sb-sidebar__nav-icon" aria-hidden="true">
              <span className="material-icons-outlined sb-icon sb-icon--sm sb-icon--danger">logout</span>
            </span>
            {!collapsed && (
              <span className="sb-sidebar__nav-label">Logout</span>
            )}
          </button>
        </div>
      )}
    </aside>
  )
}

export default Sidebar
