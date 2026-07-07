function Footer() {
  return (
    <footer className="sb-footer">
      <span className="sb-footer__copy">
        &copy; {new Date().getFullYear()} Shuttle Booking System
      </span>
      <span className="sb-footer__version">v1.0.0</span>
    </footer>
  )
}

export default Footer
