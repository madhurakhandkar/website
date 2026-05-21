import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Resume() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="resume-section" ref={ref}>
      <div className="container">
        <motion.div
          className="resume-inner"
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <div className="resume-text">
            <h2>Want the full picture?</h2>
            <p>Download my resume for a complete look at my experience, projects, and skills.</p>
          </div>
          <div className="resume-btns">
            <a href="./resume.pdf" target="_blank" rel="noopener" className="btn btn-ghost">View Resume ↗</a>
            <a href="./resume.pdf" download="Madhura_Khandkar_Resume.pdf" className="btn btn-fill">Download PDF ↓</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}