export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <span>© {new Date().getFullYear()} Karani Taitumu Collins.</span>{' '}
          <span className="muted">Building robust, scalable web applications.</span>
        </div>
        <div className="footer-links">
          <a href="#home" className="footer-link">
            Home
          </a>
          <a href="#skills" className="footer-link">
            Skills &amp; Tools
          </a>
          <a href="#projects" className="footer-link">
            Featured Projects
          </a>
        </div>
        <div className="footer-socials">
          <a
            href="https://github.com/gem-rgb"
            className="footer-link footer-social-pill"
            aria-label="GitHub"
          >
            <span aria-hidden>🐙</span>
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/karani-taitumu-315932407/"
            className="footer-link footer-social-pill"
            aria-label="LinkedIn"
          >
            <span aria-hidden>in</span>
            <span>LinkedIn</span>
          </a>
          <a
            href="mailto:karanitaitumu@gmail.com"
            className="footer-link footer-social-pill"
            aria-label="Email"
          >
            <span aria-hidden>✉</span>
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  )
}

