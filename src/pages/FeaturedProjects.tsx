export function FeaturedProjects() {
  return (
    <section id="projects" className="page-section">
      <div className="container">
        <header className="page-header">
          <h1 className="page-title">Featured Projects</h1>
          <p className="page-subtitle">
            Selected work demonstrating scalable architecture, secure APIs, and clean UX.
          </p>
        </header>

        <div className="projects-grid">
            <article className="project-card">
              <header>
                <p className="project-label">Featured</p>
                <h2 className="project-title">DataMining-Tool</h2>
                <p className="project-summary">
                  Comprehensive data mining and analysis tool built with Python. Extracts, processes, and analyzes data from various sources with support for data transformation and export to multiple formats including Excel.
                </p>
              </header>
              <div className="project-tech-row">
                <span className="project-tech-pill">Python</span>
                <span className="project-tech-pill">Data Processing</span>
                <span className="project-tech-pill">PostgreSQL</span>
              </div>
              <ul className="project-features">
                <li>Automated data extraction and processing workflows</li>
                <li>Multi-source data aggregation and analysis</li>
                <li>Excel export functionality for reporting</li>
                <li>Data validation and quality checks</li>
                <li>Configurable processing pipelines</li>
              </ul>
              <div className="project-footer-row">
                <div className="project-cta-row">
                  <a 
                    href="https://github.com/gem-rgb/DataMining-Tool"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-link"
                  >
                    View on GitHub
                  </a>
                </div>
                <p className="project-meta">Role: full developer · Python-based data pipeline.</p>
              </div>
            </article>

            <article className="project-card">
              <header>
                <p className="project-label">Featured</p>
                <h2 className="project-title">AI-Translator</h2>
                <p className="project-summary">
                  Intelligent translation service that automatically detects and translates multiple languages to English. Leverages AI capabilities with a microservices architecture and web interface for easy access.
                </p>
              </header>
              <div className="project-tech-row">
                <span className="project-tech-pill">Python</span>
                <span className="project-tech-pill">AI/ML</span>
                <span className="project-tech-pill">Web</span>
              </div>
              <ul className="project-features">
                <li>Multi-language detection and translation</li>
                <li>Microservices architecture for scalability</li>
                <li>RESTful API for easy integration</li>
                <li>Web interface for user interaction</li>
                <li>Batch translation support</li>
                <li>Docker containerization for deployment</li>
              </ul>
              <div className="project-footer-row">
                <div className="project-cta-row">
                  <a 
                    href="https://github.com/gem-rgb/AI-Translator"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-link"
                  >
                    View on GitHub
                  </a>
                </div>
                <p className="project-meta">Role: full developer · AI-powered translation system.</p>
              </div>
            </article>

            <article className="project-card">
              <header>
                <p className="project-label">Template</p>
                <h2 className="project-title">All-in-One</h2>
                <p className="project-summary">
                  Comprehensive Python project template and utilities collection. Provides a foundation for rapid development with common patterns, tools, and best practices pre-configured for scalable applications.
                </p>
              </header>
              <div className="project-tech-row">
                <span className="project-tech-pill">Python</span>
                <span className="project-tech-pill">Template</span>
                <span className="project-tech-pill">Utilities</span>
              </div>
              <ul className="project-features">
                <li>Pre-configured project structure</li>
                <li>Reusable utility modules and helpers</li>
                <li>Common design patterns implemented</li>
                <li>Configuration management setup</li>
                <li>Logging and error handling</li>
                <li>Testing framework integration</li>
              </ul>
              <div className="project-footer-row">
                <div className="project-cta-row">
                  <a 
                    href="https://github.com/gem-rgb/All-in-One"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-link"
                  >
                    View on GitHub
                  </a>
                </div>
                <p className="project-meta">Role: creator · Open-source template repository.</p>
              </div>
            </article>
        </div>

        <section className="arch-panel" aria-label="Architecture and approach">
          <p className="arch-badge">Architecture &amp; approach</p>
          <p className="arch-text">
            Modular, scalable architecture built with Python, Django, and Node.js backends. React-powered frontend interfaces that communicate with robust APIs. PostgreSQL databases engineered for reliability and performance. Containerized deployments with Docker for consistent, reproducible environments across development and production.
          </p>
        </section>
      </div>
    </section>
  )
}

