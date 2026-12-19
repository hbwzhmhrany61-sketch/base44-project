import { Link } from 'react-router-dom'
import { PROCESS, SERVICES } from '../data/site.js'
import { ArrowRight, Building } from '../components/icons.jsx'

export default function Services() {
  return (
    <>
      <div className="page-hero">
        <div className="page-hero__bg">
          <img
            src="/images/properties/palm-garden-residence.jpg"
            alt=""
            width="1200"
            height="800"
            aria-hidden="true"
          />
        </div>
        <div className="container page-hero__inner">
          <p className="eyebrow">Our Services</p>
          <h1 className="page-hero__title">Advisory, from search to stewardship</h1>
          <p className="page-hero__lead">
            Six disciplines, one relationship. Whether you are buying a first home or
            restructuring a portfolio, the same advisor stays with you.
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container">
          <div className="service-list">
            {SERVICES.map((service) => (
              <article className="service-row" id={service.id} key={service.id}>
                <p className="service-row__n">{service.n}</p>
                <h2 className="service-row__title">{service.title}</h2>
                <p className="service-row__text">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section on-dark">
        <div className="container">
          <div className="section-head reveal">
            <div className="section-head__text">
              <p className="eyebrow">How We Work</p>
              <h2 className="section-title">Four steps, no surprises</h2>
            </div>
          </div>

          <div className="process">
            {PROCESS.map((step) => (
              <div className="process__item" key={step.n}>
                <p className="process__n">{step.n}</p>
                <h3 className="process__title">{step.title}</h3>
                <p className="process__text">{step.text}</p>
              </div>
            ))}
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
