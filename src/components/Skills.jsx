import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const groups = [
  {
    cat:    'Languages',
    skills: ['Python', 'JavaScript', 'Java', 'C++', 'HTML / CSS'],
  },
  {
    cat:    'Frameworks',
    skills: ['React', 'FastAPI', 'Ruby on Rails', 'WordPress', 'Framer'],
  },
  {
    cat:    'Cloud & Tools',
    skills: ['AWS Bedrock', 'GCP', 'Firebase', 'Git', 'Linux', 'Android Studio', 'Bash'],
  },
  {
    cat:    'Libraries',
    skills: ['NumPy', 'Pandas', 'SciPy', 'Matplotlib'],
  },
]

export default function Skills() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <h2 className="sec-title">Skills</h2>
        </motion.div>

        <div className="skills-grid">
          {groups.map((g, i) => (
            <motion.div
              key={g.cat}
              className="skill-box"
              initial={{ opacity: 0, y: 22 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
            >
              <p className="skill-cat">{g.cat}</p>
              <div className="skill-pills">
                {g.skills.map(s => (
                  <span key={s} className="skill-pill">{s}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="edu-strip"
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.42 }}
        >
          <div>
            <p className="edu-school">Pennsylvania State University</p>
            <p className="edu-deg">B.S. Computer Science &nbsp;·&nbsp; Expected Dec 2026</p>
          </div>
          <p className="edu-focus">
            Deep Learning · Computer Vision<br />
            Mathematical Statistics · Computer Architecture
          </p>
        </motion.div>
      </div>
    </section>
  )
}
