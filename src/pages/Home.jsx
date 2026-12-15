import { Link } from 'react-router-dom'
import Section from '../components/Section.jsx'

const features = [
  ['Fresh Coffee', 'Locally roasted beans, brewed with care: from a rich espresso to a velvety cappuccino.'],
  ['Homemade Bakes', 'Croissants, cakes and cookies baked fresh in our kitchen every morning.'],
  ['Quiet Reading Nook', 'Soft light, comfy chairs and a shelf of well-loved books: stay as long as you like.'],
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__overlay">
          <p className="eyebrow">Welcome to</p>
          <h1>Cosy Café</h1>
          <p className="hero__tag">Freshly brewed coffee, homemade bakes &amp; a quiet place to stay a while.</p>
          <div className="btn-row">
            <Link to="/menu" className="btn">View Menu</Link>
            <Link to="/about" className="btn btn--ghost">Our Story</Link>
          </div>
        </div>
      </section>

      <Section>
        <h2>A warm corner of the city</h2>
        <p className="lead">
          Tucked away on a quiet street, Cosy Café is where slow mornings and long conversations
          belong. Pull up a chair, order something warm, and let the day wait a little.
        </p>
        <div className="cards">
          {features.map(([t, d]) => (
            <article className="card" key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}
