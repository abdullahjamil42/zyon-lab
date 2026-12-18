import Stage from './Stage'
import LogoFly from './LogoFly'
import Split from './Split'
import Motion from './Motion'
import Link from 'next/link'
import SiteFooter from './SiteFooter'
import { serviceList, industryList, postList, faqHome } from './data'
import { Sample, FaqList } from './ui'
import Flashlight from './Flashlight'
import { site, steps, reasons, banner } from './content'

export default function Home() {
  const mail = `mailto:${site.email}?subject=${encodeURIComponent('New project')}`
  return (
    <>
      <main id="top">
        <Stage mail={mail} />

        <section id="services" className="section">
          <div className="wrap">
          <div className="blk-head">
            <Split text="What we build" />
            <p className="lead" data-reveal>
              Software that takes repeated work off your team, from a single agent to a full product.
            </p>
          </div>
            <ul className="cards cards-3">
              {serviceList.map((s, i) => (
                <li key={s.slug} data-reveal>
                  <div className="card">
                    <span className="card-num">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{s.title}</h3>
                    <p>{s.summary}</p>
                  </div>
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

        <section id="industries" className="section">
          <div className="wrap">
          <div className="blk-head">
            <Split text="Who we build for" />
            <p className="lead" data-reveal>
              Small and mid-sized businesses where the same problems come up again and again.
            </p>
          </div>
            <ul className="cards cards-3">
              {industryList.map((i) => (
                <li key={i.slug} data-reveal>
                  <div className="card">
                    <h3>{i.title}</h3>
                    <p>{i.summary}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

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

        <section id="blog" className="section">
          <div className="wrap">
          <div className="blk-head">
            <Split text="From the blog" />
            <p className="lead" data-reveal>
              Short notes on scoping, building and running AI systems.
            </p>
            <Link className="btn" href="/blog" data-reveal>
              View all
            </Link>
          </div>
            <ul className="cards cards-3">
              {postList.slice(0, 3).map((p) => (
                <li key={p.slug} data-reveal>
                  <Link href={`/blog/${p.slug}`} className="card card-link">
                    <span className="card-kind">
                      {p.date} · {p.read} <Sample />
                    </span>
                    <h3>{p.title}</h3>
                    <p>{p.summary}</p>
                    <span className="card-more">Read</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="section">
          <div className="wrap">
          <div className="blk-head">
            <Split text="Why work with us" />
            <p className="lead" data-reveal>
              A small team, the same people from first call to launch.
            </p>
          </div>
            <ul className="cards cards-3">
              {reasons.map((r) => (
                <li key={r.title} data-reveal>
                  <div className="card">
                    <h3>{r.title}</h3>
                    <p>{r.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="faq" className="section">
          <div className="wrap">
            <div className="blk-head">
              <Split text="Common questions" />
            </div>
            <div data-reveal>
              <FaqList items={faqHome} />
            </div>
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
          <div className="wordmark-wrap" aria-hidden="true">
            {['wordmark', 'wordmark wordmark-lit'].map((cls) => (
              <div className={cls} key={cls}>
                <span className="footer-logo" />
              </div>
            ))}
          </div>
          <SiteFooter />
        </section>
      </main>
      <Motion />
      <Flashlight />
      <LogoFly />
    </>
  )
}
