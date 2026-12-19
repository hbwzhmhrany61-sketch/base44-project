import { Link } from 'react-router-dom'
import SearchBar from '../components/SearchBar.jsx'
import FeaturedRail from '../components/FeaturedRail.jsx'
import TeamCard from '../components/TeamCard.jsx'
import { properties } from '../data/properties.js'
import { SERVICES, STATS, TEAM, TRUST } from '../data/site.js'
import {
  ArrowRight,
  ArrowUpRight,
  Building,
  Check,
  ICONS,
} from '../components/icons.jsx'

const FEATURED = properties.filter((property) => property.featured)

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__bg">
          <img
            src="/images/hero.jpg"
            alt="Modern glass villa at blue hour with an infinity pool reflecting the evening sky"
            width="1920"
            height="1080"
            fetchpriority="high"
          />
        </div>
        <div className="hero__veil" aria-hidden="true" />

        <div className="hero__inner">
          <div className="hero__text">
            <p className="eyebrow hero__eyebrow">Luxury Real Estate</p>
            <h1 className="hero__title" id="hero-title">
              Discover Exceptional
              <br />
              Homes &amp; Investments
            </h1>
            <p className="hero__lead">
              Premium properties in prime locations. Find your dream home or the perfect
              investment with confidence.
            </p>
            <div className="hero__actions">
              <Link to="/properties" className="btn btn--light">
                Explore Properties <ArrowRight size={15} />
              </Link>
              <Link to="/contact" className="btn btn--ghost">
                Speak to an advisor
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="container hero-search">
        <SearchBar />
      </div>

      <section className="trust" aria-label="Why clients choose Horizon">
        <div className="container">
          <div className="trust__grid">
            {TRUST.map((item) => {
              const Icon = ICONS[item.icon]
              return (
                <div className="trust__item" key={item.title}>
                  <Icon size={26} />
                  <div>
                    <p className="trust__title">{item.title}</p>
                    <p className="trust__text">{item.text}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="about" aria-labelledby="about-title">
        <div className="container about__grid">
          <div className="about__text reveal">
            <p className="eyebrow">About Us</p>
            <h2 className="about__title" id="about-title">
              Who We Are
            </h2>
            <div className="about__body">
              <p>
                At Horizon Properties, we connect people with extraordinary homes and smart
                investments. Integrity, transparency, and client satisfaction are at the heart
                of everything we do.
              </p>
              <p>
                Twenty years of private-client advisory has taught us that the right property is
                rarely the first one you see — it is the one that still makes sense a decade
                later.
              </p>
            </div>
            <ul className="about__points">
              <li className="about__point">
                <Check size={14} /> Private-client advisory
              </li>
              <li className="about__point">
                <Check size={14} /> Architectural curation
              </li>
              <li className="about__point">
                <Check size={14} /> Global network
              </li>
            </ul>
            <Link to="/about" className="btn btn--outline" style={{ alignSelf: 'flex-start' }}>
              Learn More <ArrowRight size={15} />
            </Link>
          </div>

          <div className="about__media reveal" style={{ '--d': '120ms' }}>
            <div className="about__figure about__figure--main">
              <img
                src="/images/about-main.jpg"
                alt="Luxury modern home with a long pool in warm evening light"
                width="800"
                height="900"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="about__side">
              <div className="about__figure about__figure--side">
                <img
                  src="/images/about-detail.jpg"
                  alt="Interior detail with fluted glass, marble and warm oak"
                  width="500"
                  height="667"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <Link
                to="/about"
                className="about__badge"
                aria-label="More about Horizon Properties"
              >
                <ArrowUpRight size={26} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="featured" aria-labelledby="featured-title">
        <div className="container featured__layout">
          <div className="featured__intro reveal">
            <p className="eyebrow">Featured Properties</p>
            <h2 className="featured__title" id="featured-title">
              Exceptional Properties.
              <br />
              Prime Locations.
            </h2>
            <p className="section-lead">
              From lakeside pavilions to oceanfront residences — a short list of homes chosen
              for architecture, position and lasting value.
            </p>
            <Link to="/properties" className="text-link">
              View all properties <ArrowRight size={14} />
            </Link>
          </div>

          <FeaturedRail properties={FEATURED} />
        </div>
      </section>

      <section className="services section" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head reveal">
            <div className="section-head__text">
              <p className="eyebrow">Our Services</p>
              <h2 className="section-title" id="services-title">
                Advisory, from search to stewardship
              </h2>
            </div>
            <Link to="/services" className="text-link">
              All services <ArrowRight size={14} />
            </Link>
          </div>

          <div className="services__grid">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                to={`/services#${service.id}`}
                className="service reveal"
              >
                <span className="service__n">{service.n}</span>
                <h3 className="service__title">{service.title}</h3>
                <p className="service__text">{service.text}</p>
                <span className="service__arrow">
                  <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="why" aria-labelledby="why-title">
        <div className="why__media">
          <img
            src="/images/interiors/living.jpg"
            alt="Luxury living room at dusk overlooking a city skyline"
            width="1200"
            height="800"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="why__panel">
          <p className="eyebrow">Why Choose Horizon</p>
          <h2 className="why__title" id="why-title">
            Build Wealth Through
            <br />
            Real Estate.
          </h2>
          <p className="section-lead">
            We treat property as a long-term holding, not a transaction — pairing architectural
            judgement with the market evidence behind every recommendation.
          </p>

          <ul className="why__list">
            <li>
              <Check size={15} /> Off-market access across 50+ prime locations
            </li>
            <li>
              <Check size={15} /> Independent valuation before you commit
            </li>
            <li>
              <Check size={15} /> One advisor from first viewing to resale
            </li>
          </ul>

          <div className="why__stats">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="why__stat-value">{stat.value}</p>
                <p className="why__stat-label">{stat.label}</p>
              </div>
            ))}
          </div>

          <Link
            to="/services"
            className="btn btn--gold"
            style={{ alignSelf: 'flex-start', marginTop: 8 }}
          >
            Investment advisory <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="team section" aria-labelledby="team-title">
        <div className="container">
          <div className="section-head reveal">
            <div className="section-head__text">
              <p className="eyebrow">Our Team</p>
              <h2 className="section-title" id="team-title">
                Advisors who know the architecture
              </h2>
            </div>
            <Link to="/team" className="text-link">
              Meet the team <ArrowRight size={14} />
            </Link>
          </div>

          <div className="team__grid">
            {TEAM.map((member, index) => (
              <TeamCard key={member.slug} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band" aria-labelledby="cta-title">
        <div className="container cta-band__inner">
          <div className="cta-band__icon" aria-hidden="true">
            <Building size={30} />
          </div>
          <div className="cta-band__text">
            <h2 className="cta-band__title" id="cta-title">
              Ready to Find Your Perfect Property?
            </h2>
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
