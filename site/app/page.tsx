import Stage from './Stage'
import Split from './Split'
import Motion from './Motion'
import ThemeToggle from './ThemeToggle'
import { site, services, steps, reasons, banner } from './content'

export default function Home() {
  const mail = `mailto:${site.email}?subject=${encodeURIComponent('New project')}`
  return (
    <>
      <header className="nav">
        <a href="#top" className="logo" aria-label="Zyon Lab home">
          <span className="logo-img" role="img" aria-label="Zyon" />
        </a>
        <nav className="nav-links" aria-label="Main">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
        </nav>
        <ThemeToggle />
        <a className="btn btn-sm" href={mail}>
          Start a project
        </a>
      </header>

      <main id="top">
        <Stage mail={mail} />

        <section id="services" className="section">
          <div className="wrap split">
            <div className="split-head">
              <Split text="What we build" />
              <p className="lead" data-reveal>
                Software that takes repeated work off your team, from a single agent to a full product.
              </p>
            </div>
            <ul className="rows">
              {services.map((s, i) => (
                <li key={s.title} className="row" data-reveal>
                  <span className="row-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div className="marquee-group" key={copy}>
                {banner.map((word) => (
                  <span key={word} className="marquee-item">
                    {word}
                    <span className="marquee-dot" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section id="process" className="process">
          <div className="wrap process-head">
            <Split text="How a project runs" />
            <p className="process-note" data-reveal>
              Four steps, whatever the size of the project
            </p>
          </div>
          <div className="process-track">
            {steps.map((s, i) => (
              <article key={s.title} className="pstep">
                <span className="pstep-num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="pstep-text">
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="wrap">
            <div className="process-bar" aria-hidden="true">
              <span className="process-bar-fill" />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap split">
            <div className="split-head">
              <Split text="Why work with us" />
            </div>
            <ul className="rows">
              {reasons.map((r) => (
                <li key={r.title} className="row row-plain" data-reveal>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <Split text="Tell us what slows your team down" />
            <p className="contact-lead" data-reveal>
              Write a few lines about the problem. We reply with questions or a rough plan within two working days.
            </p>
            <div className="actions" data-reveal>
              <a className="btn btn-light" href={mail}>
                Email {site.email}
              </a>
            </div>
          </div>
          <div className="wordmark" aria-hidden="true">
            {'Zyon Lab'.split('').map((c, i) => (
              <span className="ch" key={i}>
                {c === ' ' ? '\u00a0' : c}
              </span>
            ))}
          </div>
          <footer className="wrap">
            <div className="footer">
              <span>© 2026 Zyon Lab</span>
              <span>
                MacBook model by{' '}
                <a href="https://sketchfab.com/3d-models/macbook-pro-m3-16-inch-2024-8e34fc2b303144f78490007d91ff57c4">
                  jackbaeten
                </a>
                , <a href="http://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
              </span>
            </div>
          </footer>
        </section>
      </main>
      <Motion />
    </>
  )
}
