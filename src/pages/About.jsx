import Section from '../components/Section.jsx'

// Placeholders — replace with the café's real address.
const MAP_QUERY = 'Galle Fort Lighthouse, Sri Lanka'
const ADDRESS = ['123 Café Street,', 'City, Country']
const PHONE = '+94 00 000 0000'
const EMAIL = 'hello@cosycafe.com'
const HOURS = [
  ['Mon – Fri', '7:00 AM – 9:00 PM'],
  ['Saturday', '8:00 AM – 10:00 PM'],
  ['Sunday', '8:00 AM – 8:00 PM'],
]

const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`

export default function About() {
  return (
    <Section className="about-page">
      <header className="loc-head">
        <h1 className="script">Our Location</h1>
        <span className="loc-rule" aria-hidden />
        <p>Find us easily!</p>
      </header>

      <a className="loc-map" href={mapsLink} target="_blank" rel="noreferrer" aria-label="Open our location in Google Maps">
        <img src="/images/lighthouse-map.webp" alt="Watercolour of Galle Lighthouse, Sri Lanka" />
        <span className="loc-map__hint">Open Maps ↗</span>
      </a>

      <figure className="polaroid">
        <img src="/images/street.webp" alt="Our café front" />
      </figure>

      <address className="loc-address">
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
        </svg>
        <span>{ADDRESS[0]}<br />{ADDRESS[1]}</span>
      </address>

      <div className="info-card">
        <div className="info-card__block">
          <h3 className="script">Opening Hours</h3>
          <ul className="hours">
            {HOURS.map(([d, t]) => (
              <li key={d}><span>{d}</span><span className="dots" /><span>{t}</span></li>
            ))}
          </ul>
        </div>
        <div className="info-card__block">
          <h3 className="script">Contact Us</h3>
          <p><span aria-hidden>☎</span> <a href={`tel:${PHONE.replace(/\s/g, '')}`}>{PHONE}</a></p>
          <p><span aria-hidden>✉</span> <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </div>
      </div>


    </Section>
  )
}
