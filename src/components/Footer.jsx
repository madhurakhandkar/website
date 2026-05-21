export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="f-name">Madhura Khandkar</span>
        <span className="f-copy">
          Designed &amp; Built by Madhura Khandkar · {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  )
}
