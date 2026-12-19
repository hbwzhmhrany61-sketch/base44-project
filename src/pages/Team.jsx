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
          <p className="eyebrow">تیم ما</p>
          <h1 className="page-hero__title">چهار مشاور، یک معیار</h1>
          <p className="page-hero__lead">
            عمداً کوچک. هر مشتری مستقیماً با یک مشاور ارشد کار می‌کند که ملک را دیده، با مالک
            دیدار کرده و سند را خوانده است.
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
            <h2 className="cta-band__title">با مشاور درست صحبت کنید</h2>
            <p className="cta-band__lead">
              بگویید به دنبال چه هستید تا شما را به متخصصی معرفی کنیم که آن بازار را می‌شناسد.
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
