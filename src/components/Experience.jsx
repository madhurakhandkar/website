import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'

const jobs = [
  {
    tab:      'Mile6',
    title:    'Software Engineer Intern',
    company:  'Mile6',
    location: 'Philadelphia, PA',
    date:     'May 2026 – Present',
    bullets: [
      'Building a <strong>40+ question digital grading system</strong> that automatically scores and ranks companies across 6 categories, cutting discovery call prep time by <strong>50%</strong>.',
      'Creating a gated report system delivering personalized PDFs on lead capture, projecting a <strong>30–40% increase</strong> in booked meetings.',
      'Integrating a single copy-paste embed snippet so Mile6 can deploy the tool for any client with zero rebuilding, projecting a <strong>2–3× pipeline growth</strong>.',
    ],
  },
  {
    tab:      'Penn State — SWE',
    title:    'Software Engineer Intern',
    company:  'Pennsylvania State University',
    location: 'State College, PA',
    date:     'Oct 2025 – May 2026',
    bullets: [
      'Developed a <strong>Ruby on Rails API</strong> processing data from LionPATH, ETDA, and ETDA Explore, supporting <strong>50,000+ records</strong>.',
      'Implemented Ruby classes and XML export logic to structure institutional data for Activity Insight import.',
      'Collaborated across teams using Git with branching workflows, PRs, and thorough code reviews.',
    ],
  },
  {
    tab:      'Penn State — Research',
    title:    'Undergraduate Research Collaborator',
    company:  'Pennsylvania State University',
    location: 'Middletown, PA',
    date:     'May 2024 – Dec 2024',
    bullets: [
      'Engineered a <strong>3D-printed biomimetic throat model</strong> with Raspberry Pi servo motors, improving instructional effectiveness by <strong>25%</strong>.',
      'Implemented Python GPIO control software simulating physiological muscle contraction and relaxation patterns.',
      'Translated anatomical requirements into technical specs with engineers and researchers; validated through undergraduate course evaluations.',
    ],
  },
]

export default function Experience() {
  const [active, setActive] = useState(0)
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <h2 className="sec-title">Experience</h2>
        </motion.div>

        <motion.div
          className="exp-layout"
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.15 }}
        >
          {/* Tab rail */}
          <div className="exp-rail" role="tablist">
            {jobs.map((j, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={active === i}
                className={`exp-tab-btn${active === i ? ' on' : ''}`}
                onClick={() => setActive(i)}
              >
                {j.tab}
              </button>
            ))}
          </div>

          {/* Content pane */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="exp-pane"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <h3 className="exp-title">
                {jobs[active].title}{' '}
                <em>@ {jobs[active].company}</em>
              </h3>
              <span className="exp-meta">
                {jobs[active].date} · {jobs[active].location}
              </span>
              <ul className="exp-list">
                {jobs[active].bullets.map((b, i) => (
                  <li key={i} className="exp-li">
                    <span dangerouslySetInnerHTML={{ __html: b }} />
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}