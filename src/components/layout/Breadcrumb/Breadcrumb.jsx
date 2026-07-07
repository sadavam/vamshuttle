function Breadcrumb({ items = [] }) {
  return (
    <nav className="sb-breadcrumb" aria-label="Breadcrumb">
      <ol className="sb-breadcrumb__list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={item.path ?? item.label} className="sb-breadcrumb__item">
              {isLast ? (
                <span className="sb-breadcrumb__label sb-breadcrumb__label--active" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <>
                  <a href={item.path} className="sb-breadcrumb__link">
                    {item.label}
                  </a>
                  <span className="sb-breadcrumb__separator" aria-hidden="true">/</span>
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumb
