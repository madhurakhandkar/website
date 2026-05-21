import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import emailjs from '@emailjs/browser'

// ─────────────────────────────────────────────────────────
//  EMAIL JS SETUP — follow the instructions in the README
//  Replace the three strings below with your actual values.
// ─────────────────────────────────────────────────────────
const EJ_SERVICE  = 'YOUR_SERVICE_ID'   // e.g. 'service_abc123'
const EJ_TEMPLATE = 'YOUR_TEMPLATE_ID'  // e.g. 'template_xyz789'
const EJ_KEY      = 'YOUR_PUBLIC_KEY'   // e.g. 'abcDEF...'

export default function Contact() {
  const formRef   = useRef(null)
  const sectionRef = useRef(null)
  const inView    = useInView(sectionRef, { once: true, margin: '-80px' })

  const [fields, setFields] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | ok | err

  const handle = e => setFields({ ...fields, [e.target.name]: e.target.value })

  const submit = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.sendForm(EJ_SERVICE, EJ_TEMPLATE, formRef.current, EJ_KEY)
      setStatus('ok')
      setFields({ name: '', email: '', message: '' })
    } catch (err) {
      console.error(err)
      setStatus('err')
    }
  }

  return (
    <section id="contact" ref={sectionRef}>
      <div className="container">
        <motion.div
          className="contact-wrap"
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="contact-h">Contact</h2>
          <p className="contact-p">
            I'm actively looking for full-time software engineering roles — whether you have 
            a position, a cool project, or just want to connect, my inbox is always open.
          </p>

          <form ref={formRef} onSubmit={submit} className="contact-form" noValidate>
            <div className="form-row">
              <input
                className="f-input"
                type="text"
                name="name"
                placeholder="Your Name"
                value={fields.name}
                onChange={handle}
                required
              />
              <input
                className="f-input"
                type="email"
                name="email"
                placeholder="Your Email"
                value={fields.email}
                onChange={handle}
                required
              />
            </div>
            <textarea
              className="f-area"
              name="message"
              placeholder="Your Message"
              value={fields.message}
              onChange={handle}
              required
            />
            <button
              type="submit"
              className="btn btn-fill f-submit"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending…' : 'Send Message →'}
            </button>

            {status === 'ok'  && <p className="f-status ok">✓ Sent! I'll reply soon.</p>}
            {status === 'err' && (
              <p className="f-status err">
                Something went wrong — email me directly at{' '}
                <a href="mailto:madhura.k648@gmail.com" style={{ color: 'var(--accent)' }}>
                  madhura.k648@gmail.com
                </a>
              </p>
            )}
          </form>

          <div className="contact-socials">
            <a href="mailto:madhura.k648@gmail.com" className="contact-s">Email ↗</a>
            <a href="https://linkedin.com/in/madhurakhandkar" target="_blank" rel="noopener" className="contact-s">LinkedIn ↗</a>
            <a href="https://github.com/madhurakhandkar" target="_blank" rel="noopener" className="contact-s">GitHub ↗</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}