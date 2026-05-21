import { motion } from 'framer-motion'

const up = (delay = 0) => ({
  initial:    { opacity: 0, y: 28 },
  animate:    { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.4, 0, 0.2, 1] },
})

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-inner">

          <motion.span className="hero-hi" {...up(0.1)}>
            Hi, my name is
          </motion.span>

          <motion.h1 className="hero-name" {...up(0.2)}>
            Madhura Khandkar.
          </motion.h1>

          <motion.p className="hero-desc" {...up(0.4)}>
            I'm a software engineer specializing in intelligent systems — AI-powered tools, 
            real-time pipelines, and full-stack applications that actually ship. Currently 
            interning at{' '}
            <a href="https://mile6.com" target="_blank" rel="noopener">Mile6</a>
            , building lead-generation products that convert.
          </motion.p>

          <motion.div className="hero-btns" {...up(0.5)}>
            <a href="#projects" className="btn btn-fill">View My Work →</a>
            <a href="#contact"  className="btn btn-ghost">Get in Touch</a>
          </motion.div>

          <motion.div className="hero-links" {...up(0.6)}>
            <a
              href="https://github.com/madhurakhandkar"
              target="_blank"
              rel="noopener"
              className="hero-link"
            >GitHub ↗</a>
            <a
              href="https://linkedin.com/in/madhurakhandkar"
              target="_blank"
              rel="noopener"
              className="hero-link"
            >LinkedIn ↗</a>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
