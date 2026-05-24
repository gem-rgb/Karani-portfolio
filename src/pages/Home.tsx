import { useState } from 'react'

export function Home() {
  return (
    <section id="home" className="page-section">
      <div className="container">
        <div className="home-layout">
          <HomeProfilePanel />

          <section className="home-intro" aria-label="Professional introduction">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              <span>Full-stack development</span>
            </div>
            <h1 className="hero-title">
              <span className="hero-name">Karani Taitumu Collins</span>
              <span className="hero-role">Full-Stack Developer</span>
            </h1>
            <p className="hero-summary">
            I build robust web applications using modern technologies with a focus on clean code and scalable architecture. My expertise spans both frontend and backend development, from interactive user interfaces to powerful server-side systems.
            <br />
            I work with Python and Django for backend development, React for dynamic frontend experiences, and Node.js for versatile server applications. With PostgreSQL, I design efficient data models that support application growth and performance.
            <br />
            I am committed to writing maintainable code, following best practices, and delivering solutions that solve real problems efficiently.
            </p>
            <p className="hero-secondary-text">
              Building reliable, scalable applications that matter.
            </p>

            <div className="hero-badges">
              <div className="chip-row">
                <span className="chip chip-pill">Python</span>
                <span className="chip chip-pill">React</span>
                <span className="chip chip-pill">Django</span>
                <span className="chip chip-pill">Node.js</span>
                <span className="chip chip-pill">PostgreSQL</span>
              </div>
            </div>

            <div className="hero-cta-row">
              <a
                href="https://drive.google.com/file/d/12m0iSkhdOhCjlrl9ByDo9-46Y9pv8EC2/view?usp=drive_link"
                className="btn btn-primary"
                target="_blank"
                rel="noreferrer"
              >
                <span className="btn-label">View Resume</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}

function HomeProfilePanel() {
  const [isMessageOpen, setIsMessageOpen] = useState(false)

  return (
    <>
      <aside id="contact" className="home-profile-panel" aria-label="Profile and contact">
        <div className="home-profile-photo">
          <div className="hero-profile-shell">
            <div className="hero-profile-inner">
              <div className="hero-avatar-ring">
                <div className="hero-avatar" aria-label="Profile image">
                  <img
                    src="https://avatars.githubusercontent.com/u/204757074?v=4"
                    alt="Karani Taitumu Collins"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit' }}
                  />
                </div>
              </div>
              <div className="hero-avatar-note">
                <span>
                  Karani Taitumu Collins
                  <br /> Full-Stack Developer
                </span>
                <span className="hero-avatar-note-dot" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        <div className="home-profile-content">
          <h2 className="section-title">Connect with me</h2>
          <ul className="home-contact-icons" aria-label="Connect with me">
            <li>
              <a href="https://github.com/gem-rgb" className="contact-pill" aria-label="GitHub">
                <span className="contact-pill-icon" aria-hidden>
                  🐙
                </span>
                <span className="contact-pill-label">GitHub</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/karani-taitumu-315932407/"
                className="contact-pill"
                aria-label="LinkedIn"
              >
                <span className="contact-pill-icon" aria-hidden>
                  in
                </span>
                <span className="contact-pill-label">LinkedIn</span>
              </a>
            </li>
          </ul>

          <div className="home-contact-group">
            <h3 className="home-contact-heading">Get in touch</h3>
            <ul className="home-contact-icons" aria-label="Get in touch">
              <li>
                <a href="mailto:karanitaitumu@gmail.com" className="contact-pill" aria-label="Email">
                  <span className="contact-pill-icon" aria-hidden>
                    ✉
                  </span>
                  <span className="contact-pill-label">Email</span>
                </a>
              </li>
              <li className="contact-pill-phone">
                <button
                  type="button"
                  className="contact-pill contact-pill-button"
                  onClick={() => setIsMessageOpen(true)}
                >
                  <span className="contact-pill-icon" aria-hidden>
                    ✉
                  </span>
                  <span className="contact-pill-label">Send message</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </aside>

      {isMessageOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
          <div className="modal-card">
            <div className="modal-header">
              <h2 id="contact-modal-title" className="page-title">
                Send Me a Message
              </h2>
              <button
                type="button"
                className="btn btn-ghost modal-close"
                onClick={() => setIsMessageOpen(false)}
                aria-label="Close message form"
              >
                ×
              </button>
            </div>

            <form className="modal-form">
              <div className="form-grid form-grid-2">
                <div className="field">
                  <label htmlFor="modal-full-name" className="field-label">
                    Full Name
                  </label>
                  <input
                    id="modal-full-name"
                    name="fullName"
                    className="input"
                    autoComplete="name"
                    placeholder="Your name"
                  />
                </div>
                <div className="field">
                  <label htmlFor="modal-email" className="field-label">
                    Email Address
                  </label>
                  <input
                    id="modal-email"
                    name="email"
                    type="email"
                    className="input"
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="form-grid" style={{ marginTop: '0.75rem' }}>
                <div className="field">
                  <label htmlFor="modal-subject" className="field-label">
                    Subject
                  </label>
                  <input
                    id="modal-subject"
                    name="subject"
                    className="input"
                    placeholder="What would you like to work on?"
                  />
                </div>

                <div className="field">
                  <label htmlFor="modal-message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="modal-message"
                    name="message"
                    className="textarea"
                    placeholder="Share a bit about your project, timeline, and goals."
                  />
                </div>

                <div className="modal-actions">
                  <button type="submit" className="btn btn-primary">
                    <span className="btn-label">Send Message</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

