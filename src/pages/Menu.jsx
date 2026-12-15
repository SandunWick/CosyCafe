import { useState } from 'react'
import Section from '../components/Section.jsx'

const img = (n) => `/images/menu/${n}.webp`

// Placeholder prices — replace later.
const categories = [
  {
    name: 'Coffee', tag: ['Rich taste,', 'big smiles.'], image: 'cappuccino',
    items: [['Cappuccino', 'cappuccino', '0.00'], ['Mocha', 'mocha', '0.00'], ['Hot Chocolate', 'hot-chocolate', '0.00']],
  },
  {
    name: 'Desserts', tag: ['Sweet moments,', 'better together.'], image: 'shortcake',
    items: [['Strawberry Shortcake', 'shortcake', '0.00'], ['Pancakes', 'pancakes', '0.00'], ['Chocolate Chip Cookies', 'cookies', '0.00']],
  },
  {
    name: 'Pastries', tag: ['Freshly baked,', 'with love.'], image: 'croissant',
    items: [['Croissant', 'croissant', '0.00'], ['Grilled Cheese', 'grilled-cheese', '0.00']],
  },
  {
    name: 'Cold Drinks', tag: ['Cool sips,', 'good vibes.'], image: 'iced-coffee',
    items: [['Iced Coffee', 'iced-coffee', '0.00'], ['Strawberry Latte', 'strawberry-latte', '0.00']],
  },
  {
    name: 'Tea', tag: ['A calm cup,', 'anytime.'], image: 'tea',
    items: [['English Breakfast Tea', 'tea', '0.00']],
  },
]

export default function Menu() {
  const [open, setOpen] = useState(null)

  return (
    <Section className="menu-page">
      <header className="loc-head">
        <h1 className="script">Our Menu</h1>
        <span className="loc-rule" aria-hidden />
      </header>

      <ul className="cat-list">
        {categories.map((c, i) => {
          const isOpen = open === i
          return (
            <li key={c.name} className={`cat ${isOpen ? 'is-open' : ''}`}>
              <button className="cat__row" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
                <img className="cat__img" src={img(c.image)} alt="" />
                <span className="cat__text">
                  <span className="cat__name script">{c.name}</span>
                  <span className="cat__tag">{c.tag[0]}<br />{c.tag[1]}</span>
                </span>
                <span className="cat__arrow" aria-hidden>→</span>
              </button>

              {isOpen && (
                <ul className="cat__items">
                  {c.items.map(([name, pic, price]) => (
                    <li key={name}>
                      <img src={img(pic)} alt="" />
                      <span>{name}</span>
                      <span className="dots" />
                      <span>{price}</span>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ul>

    </Section>
  )
}
