import { Link } from 'react-router-dom'
import { STATS, VALUES } from '../data/site.js'
import { ArrowRight, Building, ICONS } from '../components/icons.jsx'

const BAND = [...STATS, { value: '98%', label: 'Client Retention' }]

export default function About() {
  return (
    <>
      <div className="page-hero">
        <div className="page-hero__bg">
          <img src="/images/about-main.jpg" alt="" width="1200" height="900" aria-hidden="true" />
        </div>
        <div className="container page-hero__inner">
          <p className="eyebrow">About Us</p>
          <h1 className="page-hero__title">A quiet standard in luxury property</h1>
          <p className="page-hero__lead">
            Horizon Properties was founded on a simple idea: that significant property deserves
            architectural judgement, not sales pressure.
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container story">
          <div className="story__media">
            <img
              src="/images/about-detail.jpg"
              alt="Architectural detail with fluted glass, marble and warm oak"
              width="800"
              height="640"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="story__text reveal">
            <p className="eyebrow">Our Story</p>
            <h2 className="section-title">Founded on architecture, not inventory</h2>
            <p>
              We began in 2005 representing a small number of architect-designed homes in Austin.
              Two decades later the collection is international, but the method has not changed:
              we take on a limited number of clients, we visit every property ourselves, and we
              say no when a home is not right.
            </p>
            <blockquote className="story__quote">
              “We would rather show a client three right homes than thirty available ones.”
            </blockquote>
            <p>
              Our advisors work in small teams, each with a background in property, design or
              investment. That means the person showing you a house can also tell you what it will
              cost to keep, and what it may be worth in ten years.
            </p>
          </div>
        </div>
      </section>

      <section className="stat-band">
        <div className="container">
          <div className="stat-band__grid">
            {BAND.map((stat) => (
              <div className="stat-band__item" key={stat.label}>
                <p className="stat-band__value">{stat.value}</p>
                <p className="stat-band__label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section--paper">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <div className="section-head__text">
              <p className="eyebrow">What Guides Us</p>
              <h2 className="section-title">Three principles, applied without exception</h2>
            </div>
          </div>

          <div className="values">
            {VALUES.map((value, index) => {
              const Icon = ICONS[value.icon]
              return (
                <article className="value reveal" key={value.title} style={{ '--d': `${index * 90}ms` }}>
                  <Icon size={24} />
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <div className="cta-band__icon" aria-hidden="true">
            <Building size={30} />
          </div>
          <div className="cta-band__text">
            <h2 className="cta-band__title">Ready to Find Your Perfect Property?</h2>
            <p className="cta-band__lead">
              Let our experts guide you to the right home or investment.
            </p>
          </div>
          <div className="cta-band__action">
            <Link to="/contact" className="btn btn--dark">
              Get in Touch <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
