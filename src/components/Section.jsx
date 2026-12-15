// Paper-texture section with optional floral corner — reused on every page.
export default function Section({ children, corner = true, className = '' }) {
  return (
    <section className={`paper ${className}`}>
      {corner && <img className="paper__corner" src="/images/floral-corner.webp" alt="" aria-hidden />}
      <div className="paper__inner">{children}</div>
    </section>
  )
}
