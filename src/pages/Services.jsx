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
          <p className="eyebrow">خدمات ما</p>
          <h1 className="page-hero__title">مشاوره، از جست‌وجو تا نگهداری</h1>
          <p className="page-hero__lead">
            شش تخصص، یک رابطه. چه نخستین خانه را می‌خرید و چه سبد دارایی‌تان را بازآرایی
            می‌کنید، همان مشاور با شما می‌ماند.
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
              <p className="eyebrow">چگونه کار می‌کنیم</p>
              <h2 className="section-title">چهار گام، بدون غافلگیری</h2>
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
            <h2 className="cta-band__title">آماده‌اید ملک ایده‌آل‌تان را پیدا کنید؟</h2>
            <p className="cta-band__lead">
              کارشناسان ما شما را به خانه یا سرمایه‌گذاری درست هدایت می‌کنند.
            </p>
          </div>
          <div className="cta-band__action">
            <Link to="/contact" className="btn btn--dark">
              تماس بگیرید <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
