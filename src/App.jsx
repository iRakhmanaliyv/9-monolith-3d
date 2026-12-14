import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import SceneCanvas from './components/SceneCanvas'

const ease = [0.22, 1, 0.36, 1]

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.08, ease } }),
}

const capabilities = [
  { num: '01', title: '3D Web Experiences', text: 'Immersive WebGL scenes built for speed, clarity, and brand presence — not just visual noise.' },
  { num: '02', title: 'Product Visualization', text: 'Sculptural product renders and interactive showcases that make complex objects feel tangible.' },
  { num: '03', title: 'Motion Systems', text: 'Purposeful animation, scroll choreography, and micro-interactions that guide attention.' },
]

const works = [
  { tag: 'Launch Experience', title: 'AERO\nFORGE', text: 'A product reveal site blending physical form language with real-time 3D interaction.' },
  { tag: 'Brand Platform', title: 'NOVA\nLABS', text: 'A modular identity system translated into a living, interactive web environment.' },
  { tag: 'Digital Installation', title: 'FORM\nSTUDY', text: 'An exploratory spatial interface for a design exhibition and digital catalog.' },
]

const process = [
  { num: '01', title: 'Discover', text: 'We define the brand, audience, and the one moment the experience should make unforgettable.' },
  { num: '02', title: 'Shape', text: 'We sculpt visual direction, 3D language, and interaction rhythm into a clear concept.' },
  { num: '03', title: 'Build', text: 'We engineer performant scenes, responsive layouts, and polished motion as one system.' },
  { num: '04', title: 'Launch', text: 'We optimize, refine, and ship with the details that separate good from memorable.' },
]

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M17 7H8M17 7v9" />
    </svg>
  )
}

export default function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <nav className="nav">
          <a href="#top" className="brand" aria-label="Monolith home">
            <span className="brand-mark" aria-hidden="true" />
            MONOLITH
          </a>
          <div className="nav-links">
            <a href="#capabilities">Capabilities</a>
            <a href="#work">Work</a>
            <a href="#process">Process</a>
          </div>
          <a href="#contact" className="nav-cta">Start a project</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <SceneCanvas />
          <div className="hero-overlay" aria-hidden="true" />
          <div className="hero-content">
            <div>
              <motion.div className="section-label" variants={reveal} initial="hidden" animate="show" custom={0}>
                Digital fabrication studio
              </motion.div>
              <motion.h1 variants={reveal} initial="hidden" animate="show" custom={1}>
                Sculpted <span className="serif">digital</span> forms.
              </motion.h1>
            </div>
            <motion.div className="hero-side" variants={reveal} initial="hidden" animate="show" custom={2}>
              <p>
                We craft bold 3D web experiences for brands that want to feel tangible, modern, and impossible to ignore.
              </p>
              <div className="hero-actions">
                <a href="#work" className="btn-primary">View work <Arrow /></a>
                <a href="#capabilities" className="btn-ghost">Our approach</a>
              </div>
              <div style={{ marginTop: 40 }}>
                <div className="hero-stat">
                  <div className="hero-stat-value">24+</div>
                  <div className="hero-stat-label">Projects shipped</div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-value">60fps</div>
                  <div className="hero-stat-label">Performance target</div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-value">3D</div>
                  <div className="hero-stat-label">Native web craft</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="capabilities" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <motion.div className="section-label" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={reveal}>Capabilities</motion.div>
                <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={reveal} custom={1}>
                  Built for brands with <span className="serif">dimension.</span>
                </motion.h2>
              </div>
              <motion.p initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={reveal} custom={2}>
                From concept to live deployment, we design and engineer interactive experiences where every visual choice has intent.
              </motion.p>
            </div>
            <div className="cap-grid">
              {capabilities.map((item, i) => (
                <motion.article key={item.num} className="cap-card" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} variants={reveal} custom={i}>
                  <div className="cap-num">{item.num}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="section work-section">
          <div className="container">
            <div className="section-head">
              <div>
                <motion.div className="section-label" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}>Selected work</motion.div>
                <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} custom={1}>
                  Work that <span className="serif">leaves a mark.</span>
                </motion.h2>
              </div>
              <motion.p initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} custom={2}>
                A snapshot of the kind of digital objects, launch moments, and interactive systems we love to build.
              </motion.p>
            </div>
            <div className="work-grid">
              <motion.article className="work-card" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}>
                <div>
                  <div className="work-tag">{works[0].tag}</div>
                  <h3>{works[0].title.split('\n').map((line, i) => <span key={i}>{line}<br /></span>)}</h3>
                  <p>{works[0].text}</p>
                </div>
                <div className="work-index" aria-hidden="true">01</div>
              </motion.article>
              <div className="work-stack">
                {works.slice(1).map((item, i) => (
                  <motion.article key={item.title} className="work-card" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} custom={i + 1}>
                    <div>
                      <div className="work-tag">{item.tag}</div>
                      <h3>{item.title.split('\n').map((line, j) => <span key={j}>{line}<br /></span>)}</h3>
                      <p>{item.text}</p>
                    </div>
                    <div className="work-index" aria-hidden="true">0{i + 2}</div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <motion.div className="section-label" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}>Process</motion.div>
                <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} custom={1}>
                  Clear process. <span className="serif">Sharp output.</span>
                </motion.h2>
              </div>
              <motion.p initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} custom={2}>
                We keep the workflow tight so the creative stays ambitious and the delivery stays dependable.
              </motion.p>
            </div>
            <div className="process-grid">
              {process.map((step, i) => (
                <motion.article key={step.num} className="process-step" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} custom={i}>
                  <span className="process-step-num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="cta-section">
          <div className="container">
            <motion.div className="cta-box" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}>
              <div>
                <div className="section-label">Let’s build</div>
                <h2>Have a bold idea?<br /><span className="serif">Make it real.</span></h2>
                <p>We partner with teams who want their digital presence to feel crafted, dimensional, and ahead of the curve.</p>
              </div>
              <a className="btn-primary" href="mailto:hello@monolith.studio">hello@monolith.studio <Arrow /></a>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="brand"><span className="brand-mark" aria-hidden="true" />MONOLITH</div>
          <span>Digital fabrication studio / 2026</span>
        </div>
      </footer>
    </>
  )
}
