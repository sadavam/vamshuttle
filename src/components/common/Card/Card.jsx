function Card({ children, variant = 'default', onClick }) {
  const classes = [
    'sb-card',
    `sb-card--${variant}`,
    onClick ? 'sb-card--interactive' : '',
  ].filter(Boolean).join(' ')

  return (
    <div className={classes} onClick={onClick} role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined}>
      {children}
    </div>
  )
}

function CardHeader({ children }) {
  return <div className="sb-card__header">{children}</div>
}

function CardBody({ children }) {
  return <div className="sb-card__body">{children}</div>
}

function CardFooter({ children }) {
  return <div className="sb-card__footer">{children}</div>
}

Card.Header = CardHeader
Card.Body = CardBody
Card.Footer = CardFooter

export default Card
