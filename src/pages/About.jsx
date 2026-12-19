import { Link } from 'react-router-dom'
import { STATS, VALUES } from '../data/site.js'
import { ArrowRight, Building, ICONS } from '../components/icons.jsx'

const BAND = [...STATS, { value: '۹۸٪', label: 'رضایت مشتریان' }]

export default function About() {
  return (
    <>
      <div className="page-hero">
        <div className="page-hero__bg">
          <img src="/images/about-main.jpg" alt="" width="1200" height="900" aria-hidden="true" />
        </div>
        <div className="container page-hero__inner">
          <p className="eyebrow">درباره ما</p>
          <h1 className="page-hero__title">معیاری آرام در املاک لوکس</h1>
          <p className="page-hero__lead">
            هورایزن بر یک باور ساده بنا شد: ملک مهم شایسته قضاوت معماری است، نه فشار فروش.
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container story">
          <div className="story__media">
            <img
              src="/images/about-detail.jpg"
              alt="جزئیات معماری با شیشه شیاردار، سنگ مرمر و بلوط گرم"
              width="800"
              height="640"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="story__text reveal">
            <p className="eyebrow">داستان ما</p>
            <h2 className="section-title">بنا بر معماری، نه موجودی</h2>
            <p>
              کار را در سال ۲۰۰۵ با نمایندگی تعداد کمی خانه معمارساخته در آستین آغاز کردیم. دو
              دهه بعد مجموعه ما بین‌المللی شده، اما روش تغییر نکرده است: تعداد محدودی مشتری
              می‌پذیریم، هر ملک را خودمان می‌بینیم و وقتی خانه‌ای مناسب نیست، «نه» می‌گوییم.
            </p>
            <blockquote className="story__quote">
              «ترجیح می‌دهیم سه خانه درست را به یک مشتری نشان دهیم تا سی خانه موجود را.»
            </blockquote>
            <p>
              مشاوران ما در تیم‌های کوچک کار می‌کنند و هر یک پیشینه‌ای در املاک، طراحی یا
              سرمایه‌گذاری دارند. یعنی همان کسی که خانه را به شما نشان می‌دهد، می‌تواند بگوید
              نگهداری آن چقدر هزینه دارد و ده سال دیگر چه ارزشی خواهد داشت.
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
              <p className="eyebrow">چه چیزی راهنمای ماست</p>
              <h2 className="section-title">سه اصل، بی‌استثنا</h2>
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
