import { Link } from 'react-router-dom'
import TeamCard from '../components/TeamCard.jsx'
import { TEAM } from '../data/site.js'
import { ArrowRight, Building } from '../components/icons.jsx'

export default function Team() {
  return (
    <>
      <div className="page-hero">
        <div className="page-hero__bg">
          <img
            src="/images/properties/modern-hillside-retreat.jpg"
            alt=""
            width="1200"
            height="800"
            aria-hidden="true"
          />
        </div>
        <div className="container page-hero__inner">
          <p className="eyebrow">Our Team</p>
          <h1 className="page-hero__title">Four advisors, one standard</h1>
          <p className="page-hero__lead">
            Small by design. Every client works directly with a senior advisor who has seen the
            property, met the owner and read the title.
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container">
          <div className="team__grid">
            {TEAM.map((member, index) => (
              <TeamCard key={member.slug} member={member} index={index} />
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
            <h2 className="cta-band__title">Speak with the right advisor</h2>
            <p className="cta-band__lead">
              Tell us what you are looking for and we will introduce you to the specialist who
              knows that market.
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
