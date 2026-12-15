export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__brand">Cosy <em>Café</em></p>
      <p>123 Café Street, City · +94 00 000 0000</p>
      <p className="footer__small">Open every day of the week</p>
      <p className="footer__small">© {new Date().getFullYear()} Cosy Café</p>
    </footer>
  )
}
