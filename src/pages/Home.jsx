import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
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
      <Hero />

      <div className="container hero-search">
        <SearchBar />
      </div>

      <section className="trust" aria-label="چرا مشتریان هورایزن را انتخاب می‌کنند">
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
            <p className="eyebrow">درباره ما</p>
            <h2 className="about__title" id="about-title">
              ما چه کسانی هستیم
            </h2>
            <div className="about__body">
              <p>
                در هورایزن، آدم‌ها را به خانه‌های استثنایی و سرمایه‌گذاری‌های هوشمند وصل
                می‌کنیم. صداقت، شفافیت و رضایت مشتری قلب همه کارهای ماست.
              </p>
              <p>
                دو دهه مشاوره به مشتریان خصوصی به ما آموخته است که خانه درست به‌ندرت اولین
                خانه‌ای است که می‌بینید — خانه‌ای است که ده سال بعد هم منطقی باقی می‌ماند.
              </p>
            </div>
            <ul className="about__points">
              <li className="about__point">
                <Check size={14} /> مشاوره خصوصی
              </li>
              <li className="about__point">
                <Check size={14} /> گزینش معماری
              </li>
              <li className="about__point">
                <Check size={14} /> شبکه جهانی
              </li>
            </ul>
            <Link to="/about" className="btn btn--outline" style={{ alignSelf: 'flex-start' }}>
              بیشتر بدانید <ArrowRight size={15} />
            </Link>
          </div>

          <div className="about__media reveal" style={{ '--d': '120ms' }}>
            <div className="about__figure about__figure--main">
              <img
                src="/images/about-main.jpg"
                alt="خانه مدرن لوکس با استخری بلند در نور گرم غروب"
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
                  alt="جزئیات داخلی با شیشه شیاردار، سنگ مرمر و بلوط گرم"
                  width="500"
                  height="667"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <Link
                to="/about"
                className="about__badge"
                aria-label="بیشتر درباره هورایزن"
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
            <p className="eyebrow">املاک منتخب</p>
            <h2 className="featured__title" id="featured-title">
              املاک استثنایی.
              <br />
              موقعیت‌های ممتاز.
            </h2>
            <p className="section-lead">
              از پاویون‌های کنار دریاچه تا اقامتگاه‌های ساحلی — فهرستی کوتاه از خانه‌هایی که
              برای معماری، موقعیت و ارزش پایدار انتخاب شده‌اند.
            </p>
            <Link to="/properties" className="text-link">
              مشاهده همه املاک <ArrowRight size={14} />
            </Link>
          </div>

          <FeaturedRail properties={FEATURED} />
        </div>
      </section>

      <section className="services section" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head reveal">
            <div className="section-head__text">
              <p className="eyebrow">خدمات ما</p>
              <h2 className="section-title" id="services-title">
                مشاوره، از جست‌وجو تا نگهداری
              </h2>
            </div>
            <Link to="/services" className="text-link">
              همه خدمات <ArrowRight size={14} />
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
            alt="نشیمن لوکس در غروب با چشم‌انداز خط آسمان شهر"
            width="1200"
            height="800"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="why__panel">
          <p className="eyebrow">چرا هورایزن</p>
          <h2 className="why__title" id="why-title">
            از طریق املاک
            <br />
            ثروت بسازید.
          </h2>
          <p className="section-lead">
            ما ملک را یک دارایی بلندمدت می‌بینیم، نه یک معامله — و قضاوت معماری را با شواهد
            بازار پشت هر پیشنهاد همراه می‌کنیم.
          </p>

          <ul className="why__list">
            <li>
              <Check size={15} /> دسترسی خارج از بازار در بیش از ۵۰ موقعیت ممتاز
            </li>
            <li>
              <Check size={15} /> ارزیابی مستقل پیش از تصمیم نهایی
            </li>
            <li>
              <Check size={15} /> یک مشاور، از نخستین بازدید تا فروش دوباره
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
            مشاوره سرمایه‌گذاری <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="team section" aria-labelledby="team-title">
        <div className="container">
          <div className="section-head reveal">
            <div className="section-head__text">
              <p className="eyebrow">تیم ما</p>
              <h2 className="section-title" id="team-title">
                مشاورانی که معماری را می‌شناسند
              </h2>
            </div>
            <Link to="/team" className="text-link">
              آشنایی با تیم <ArrowRight size={14} />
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
              آماده‌اید ملک ایده‌آل‌تان را پیدا کنید؟
            </h2>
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
