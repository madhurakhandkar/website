import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const projects = [
  {
    name:      'DigiLib',
    badge:     'badge-award',
    badgeText: '🏆 $2K Award',
    icon:      '◈',
    desc:      'AI-powered research tool for finding credible academic sources. Won <strong>2nd Place</strong> in the Bardusch Family IdeaMakers Challenge. Built dynamic LLM retrieval pipelines connecting OpenAlex with conversational AI, improving research efficiency by <strong>40%</strong>.',
    stack:     ['Python', 'AWS Bedrock', 'React', 'LLaMA 3'],
  },
  {
    name:      'LearnForce',
    badge:     'badge-active',
    badgeText: 'Active',
    icon:      '◇',
    desc:      'AI voice copilot providing real-time guidance on web platforms. Tracked click, scroll, and reading-time events across 3+ sites, streaming to FastAPI for validation. AWS Bedrock returns recommendations at <strong>800ms</strong> alongside progress dashboards.',
    stack:     ['Python', 'JavaScript', 'React', 'FastAPI', 'AWS Bedrock'],
  },
  {
    name:      'CreditWise',
    badge:     'badge-ship',
    badgeText: 'Shipped',
    icon:      '◻',
    desc:      'Web app helping transfer students verify credit transfer eligibility across institutions. Supports <strong>30+ course equivalencies</strong> across 3 universities. Reduced search time by <strong>30%</strong> by centralizing credit data into one student-friendly platform.',
    stack:     ['React', 'Firebase', 'Figma'],
  },
]

function Card({ p, delay, parentInView }) {
  return (
    <motion.div
      className="proj-card"
      initial={{ opacity: 0, y: 26 }}
      animate={parentInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="proj-top">
        <span className="proj-icon">{p.icon}</span>
        <span className={`proj-badge ${p.badge}`}>{p.badgeText}</span>
      </div>

      <h3 className="proj-name">{p.name}</h3>

      <p className="proj-desc" dangerouslySetInnerHTML={{ __html: p.desc }} />

      <div className="proj-stack">
        {p.stack.map(t => (
          <span key={t} className="proj-tech">{t}</span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <h2 className="sec-title">Projects</h2>
        </motion.div>

        <div className="proj-grid">
          {projects.map((p, i) => (
            <Card key={p.name} p={p} delay={i * 0.12} parentInView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
