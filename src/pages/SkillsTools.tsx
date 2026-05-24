export function SkillsTools() {
  return (
    <section id="skills" className="page-section">
      <div className="container">
        <header className="page-header">
          <h1 className="page-title">Skills &amp; Tools</h1>
          <p className="page-subtitle">My toolkit for building scalable, secure web applications.</p>
        </header>

          <div className="skills-grid">
            <section className="skills-card">
              <header className="card-header">
                <div>
                  <h2 className="card-title">Frontend</h2>
                  <p className="card-subtitle">Interactive and responsive user interfaces built with React. Creating engaging experiences with clean, maintainable code.</p>
                </div>
              </header>
              <div className="skills-list">
                <span className="skills-pill">React</span>
                <span className="skills-pill">JavaScript</span>
                <span className="skills-pill">HTML & CSS</span>
              </div>
            </section>

            <section className="skills-card">
              <header className="card-header">
                <div>
                  <h2 className="card-title">Backend</h2>
                  <p className="card-subtitle">Scalable server-side applications using Python, Django, and Node.js. Building robust APIs and services that power web applications.</p>
                </div>
              </header>
              <div className="skills-list">
                <span className="skills-pill">Python</span>
                <span className="skills-pill">Django</span>
                <span className="skills-pill">Node.js</span>
                <span className="skills-pill">REST APIs</span>
              </div>
            </section>

            <section className="skills-card">
              <header className="card-header">
                <div>
                  <h2 className="card-title">Databases</h2>
                  <p className="card-subtitle">PostgreSQL expertise for designing efficient, reliable data models. Building well-structured database schemas that support application growth.</p>
                </div>
              </header>
              <div className="skills-list">
                <span className="skills-pill">PostgreSQL</span>
                <span className="skills-pill">Database Design</span>
                <span className="skills-pill">SQL</span>
              </div>
            </section>

            <section className="skills-card">
              <header className="card-header">
                <div>
                  <h2 className="card-title">Tools & Practices</h2>
                  <p className="card-subtitle">Version control, modern development workflows, and best practices for collaborative software development.</p>
                </div>
              </header>
              <div className="skills-list">
                <span className="skills-pill">Git</span>
                <span className="skills-pill">GitHub</span>
                <span className="skills-pill">Docker</span>
                <span className="skills-pill">Linux</span>
                <span className="skills-pill">Code Quality</span>
              </div>
            </section>
          </div>

        <section className="page-section" aria-label="Engineering values">
          <div className="section-heading-row">
            <div>
              <h2 className="section-title">Engineering values</h2>
              <p className="section-subtitle">Principles that guide how I design, build, and ship software.</p>
            </div>
          </div>
          <div className="values-row">
            <span className="value-pill">Code quality</span>
            <span className="value-pill">Performance</span>
            <span className="value-pill">Security</span>
            <span className="value-pill">Maintainability</span>
            <span className="value-pill">User experience</span>
          </div>
        </section>
      </div>
    </section>
  )
}

