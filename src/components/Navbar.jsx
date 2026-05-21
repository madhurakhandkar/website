import { useState, useEffect } from 'react'

const links = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects',   label: 'Projects' },
  { href: '#skills',     label: 'Skills' },
  { href: '#contact',    label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)
  const [theme, setTheme]       = useState('dark')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
  }

  const close = () => setOpen(false)

  return (
    <>
      <nav className={`nav${scrolled ? ' blur' : ''}`}>
        <div className="nav-inner">
          <a href="#hero" className="nav-logo" onClick={close}>mk.</a>

          <ul className="nav-links">
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href} className="nav-a">{l.label}</a>
              </li>
            ))}
            <li>
              <button onClick={toggleTheme} className="theme-toggle">
                {theme === 'dark' ? '☀ Light' : '☾ Dark'}
              </button>
            </li>
            <li>
              <a href="mailto:madhura.k648@gmail.com" className="nav-a nav-hire">
                Hire Me
              </a>
            </li>
          </ul>

          <button
            className="nav-burger"
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle navigation"
          >
            <span style={{ transform: open ? 'translateY(6.5px) rotate(45deg)' : 'none' }} />
            <span style={{ opacity: open ? 0 : 1 }} />
            <span style={{ transform: open ? 'translateY(-6.5px) rotate(-45deg)' : 'none' }} />
          </button>
        </div>
      </nav>

      <div className={`nav-overlay${open ? ' open' : ''}`}>
        {links.map(l => (
          <a key={l.href} href={l.href} onClick={close}>{l.label}</a>
        ))}
        <button onClick={() => { toggleTheme(); close() }} className="theme-toggle">
          {theme === 'dark' ? '☀ Light Mode' : '☾ Dark Mode'}
        </button>
        <a href="mailto:madhura.k648@gmail.com" onClick={close}
          style={{ color: 'var(--accent)', fontSize: '1.5rem' }}>
          Hire Me
        </a>
      </div>
    </>
  )
}