import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { useTheme } from './ThemeProvider'

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#skills', label: 'Skills & Tools' },
  { href: '#projects', label: 'Featured Projects' },
] as const

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    if (!menuOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu()
    }
    document.addEventListener('keydown', onKeyDown)

    const t = window.setTimeout(() => closeButtonRef.current?.focus(), 0)

    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(t)
    }
  }, [menuOpen, closeMenu])

  const handleNavClick = () => {
    closeMenu()
  }

  return (
    <header className="navbar" aria-label="Primary">
      <div className="container navbar-inner">
        <a href="#home" className="nav-brand" onClick={handleNavClick}>
          <div className="nav-logo-mark" aria-hidden="true">
            KT
          </div>
          <div className="nav-text-block">
            <span className="nav-name">Karani Taitumu Collins</span>
            <span className="nav-role">Full-Stack Developer · Python & React</span>
          </div>
        </a>

        <nav className="nav-links nav-links--desktop" aria-label="Main sections">
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} href={href} className="nav-link">
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <div className="nav-theme-toggle" aria-label="Appearance" role="group">
            <button
              type="button"
              className={`nav-theme-pill ${theme === 'light' ? 'nav-theme-pill-active' : ''}`}
              onClick={() => theme !== 'light' && toggleTheme()}
              aria-pressed={theme === 'light'}
              aria-label="Use light mode"
            >
              ☼
            </button>
            <button
              type="button"
              className={`nav-theme-pill ${theme === 'dark' ? 'nav-theme-pill-active' : ''}`}
              onClick={() => theme !== 'dark' && toggleTheme()}
              aria-pressed={theme === 'dark'}
              aria-label="Use dark mode"
            >
              ☾
            </button>
          </div>

          <a href="#contact" className="btn btn-primary nav-contact-btn nav-contact-btn--desktop">
            <span className="btn-label">Contact</span>
            <span className="nav-contact-icon" aria-hidden="true">
              →
            </span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className="nav-hamburger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="nav-hamburger-box" aria-hidden="true">
              <span className={`nav-hamburger-line ${menuOpen ? 'is-open' : ''}`} />
              <span className={`nav-hamburger-line ${menuOpen ? 'is-open' : ''}`} />
              <span className={`nav-hamburger-line ${menuOpen ? 'is-open' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      <div
        className={`nav-mobile-backdrop ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
        onClick={closeMenu}
        onKeyDown={(e) => e.key === 'Escape' && closeMenu()}
      />

      <nav
        id={menuId}
        className={`nav-mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="nav-mobile-drawer-header">
          <span className="nav-mobile-drawer-title">Menu</span>
          <button
            ref={closeButtonRef}
            type="button"
            className="btn btn-ghost nav-mobile-close"
            aria-label="Close menu"
            onClick={closeMenu}
          >
            ×
          </button>
        </div>
        <div className="nav-mobile-links">
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} href={href} className="nav-mobile-link" onClick={handleNavClick}>
              {label}
            </a>
          ))}
          <a href="#contact" className="nav-mobile-link nav-mobile-link--cta" onClick={handleNavClick}>
            Contact
          </a>
        </div>
      </nav>
    </header>
  )
}
