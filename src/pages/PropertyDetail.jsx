import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Gallery from '../components/Gallery.jsx'
import Modal from '../components/Modal.jsx'
import InquiryForm from '../components/InquiryForm.jsx'
import PropertyCard from '../components/PropertyCard.jsx'
import { getProperty, getSimilar } from '../data/properties.js'
import { getAgent } from '../data/site.js'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { fa } from '../utils/fa.js'
import {
  Area,
  ArrowRight,
  Bath,
  Bed,
  Building,
  Check,
  Heart,
  Mail,
  Phone,
  Pin,
} from '../components/icons.jsx'

export default function PropertyDetail() {
  const { slug } = useParams()
  const property = getProperty(slug)
  const [modal, setModal] = useState(null)
  const { isFavorite, toggle } = useFavorites()

  if (!property) {
    return (
      <div className="page-hero">
        <div className="container page-hero__inner">
          <p className="eyebrow">یافت نشد</p>
          <h1 className="page-hero__title">این ملک دیگر در فهرست نیست</h1>
          <p className="page-hero__lead">
            خانه‌ای که دنبالش بودید ممکن است فروخته یا از فهرست خارج شده باشد. مجموعه فعلی را
            ببینید.
          </p>
          <Link to="/properties" className="btn btn--light" style={{ marginTop: 12 }}>
            بازگشت به املاک <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    )
  }

  const agent = getAgent(property.agent)
  const similar = getSimilar(property)
  const saved = isFavorite(property.id)
  const telHref = `tel:${agent.phone.replace(/[^\d+]/g, '')}`
  const initials = agent.name
    .split(' ')
    .map((part) => part[0])
    .join('')

  return (
    <article className="detail-page">
      <div className="page-hero page-hero--detail">
        <div className="page-hero__bg">
          <img src={property.image} alt="" width="1200" height="800" aria-hidden="true" />
        </div>

        <div className="container">
          <nav className="breadcrumb" aria-label="مسیر صفحه">
            <Link to="/">خانه</Link>
            <span aria-hidden="true">/</span>
            <Link to="/properties">املاک</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{property.name}</span>
          </nav>

          <div className="detail-head">
            <div className="detail-head__main">
              <h1 className="detail-title">{property.name}</h1>
              <div className="detail-sub">
                <span>
                  <Pin size={14} /> {property.location}
                </span>
                <span>
                  <Building size={14} /> {property.type}
                </span>
                <span>ساخته‌شده در {fa(property.year)}</span>
              </div>
            </div>

            <div className="detail-head__price">
              <p className="detail-price">{property.priceLabel}</p>
              <button
                type="button"
                className="fav-btn"
                aria-pressed={saved}
                onClick={() => toggle(property.id)}
              >
                <Heart size={16} filled={saved} />
                {saved ? 'ذخیره‌شده' : 'ذخیره'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <Gallery images={property.gallery} title={property.name} />

        <div className="detail__grid">
          <div className="detail__main">
            <div className="spec-row">
              <div className="spec">
                <Bed size={22} />
                <div>
                  <p className="spec__value">{fa(property.beds)}</p>
                  <p className="spec__label">خواب</p>
                </div>
              </div>
              <div className="spec">
                <Bath size={22} />
                <div>
                  <p className="spec__value">{fa(property.baths)}</p>
                  <p className="spec__label">سرویس</p>
                </div>
              </div>
              <div className="spec">
                <Area size={22} />
                <div>
                  <p className="spec__value">{fa(property.sqft)}</p>
                  <p className="spec__label">فوت مربع</p>
                </div>
              </div>
              <div className="spec">
                <Building size={22} />
                <div>
                  <p className="spec__value">{property.lot}</p>
                  <p className="spec__label">زمین</p>
                </div>
              </div>
            </div>

            <section className="block">
              <h2 className="block__title">درباره این ملک</h2>
              <div className="block__text">
                <p>{property.summary}</p>
                {property.description.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section className="block">
              <h2 className="block__title">ویژگی‌های کلیدی</h2>
              <ul className="feature-list">
                {property.features.map((feature) => (
                  <li key={feature}>
                    <Check size={15} /> {feature}
                  </li>
                ))}
              </ul>
            </section>

            <section className="block">
              <h2 className="block__title">امکانات</h2>
              <ul className="amenities">
                {property.amenities.map((amenity) => (
                  <li key={amenity}>{amenity}</li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="detail__aside">
            <div className="side-card">
              <div className="side-card__price">
                <strong>{property.priceLabel}</strong>
                <span>{property.type}</span>
              </div>

              <div className="agent">
                <div className="agent__avatar agent__avatar--monogram" aria-hidden="true">
                  {initials}
                </div>
                <div>
                  <p className="agent__name">{agent.name}</p>
                  <p className="agent__role">{agent.role}</p>
                </div>
              </div>

              <div className="agent__contact">
                <a href={telHref}>
                  <Phone size={15} /> {agent.phone}
                </a>
                <a href={`mailto:${agent.email}`} dir="ltr">
                  <Mail size={15} /> {agent.email}
                </a>
              </div>

              <div className="side-actions">
                <button
                  type="button"
                  className="btn btn--dark btn--block"
                  onClick={() => setModal('contact')}
                >
                  تماس با مشاور
                </button>
                <button
                  type="button"
                  className="btn btn--outline btn--block"
                  onClick={() => setModal('viewing')}
                >
                  درخواست بازدید
                </button>
              </div>

              <p className="side-note">
                کد ملک {property.id.slice(0, 8).toUpperCase()} · بازدید با هماهنگی قبلی
              </p>
            </div>
          </aside>
        </div>

        <section className="similar" aria-labelledby="similar-title">
          <div className="section-head">
            <div className="section-head__text">
              <p className="eyebrow">شاید بپسندید</p>
              <h2 className="section-title" id="similar-title">
                املاک مشابه
              </h2>
            </div>
            <Link to="/properties" className="text-link">
              مشاهده همه <ArrowRight size={14} />
            </Link>
          </div>

          <div className="property-grid">
            {similar.map((item, index) => (
              <PropertyCard
                key={item.id}
                property={item}
                variant="light"
                index={index}
              />
            ))}
          </div>
        </section>
      </div>

      <div className="mobile-bar">
        <div className="mobile-bar__price">
          <strong>{property.priceLabel}</strong>
          <span>
            {fa(property.beds)} خواب · {fa(property.baths)} سرویس · {fa(property.sqft)} فوت مربع
          </span>
        </div>
        <div className="mobile-bar__actions">
          <button
            type="button"
            className="icon-btn"
            aria-pressed={saved}
            aria-label={saved ? 'حذف از ذخیره‌ها' : 'ذخیره ملک'}
            onClick={() => toggle(property.id)}
          >
            <Heart size={17} filled={saved} />
          </button>
          <button
            type="button"
            className="btn btn--dark btn--sm"
            onClick={() => setModal('contact')}
          >
            تماس با مشاور
          </button>
        </div>
      </div>

      <Modal
        open={modal === 'contact'}
        onClose={() => setModal(null)}
        title={`پرسش درباره ${property.name}`}
        lead={`${agent.name} این ملک را مدیریت می‌کند و ظرف یک روز کاری پاسخ می‌دهد.`}
      >
        <InquiryForm mode="contact" subject={property.name} />
      </Modal>

      <Modal
        open={modal === 'viewing'}
        onClose={() => setModal(null)}
        title="درخواست بازدید"
        lead={`بازدید خصوصی از ${property.name} با برنامه شما هماهنگ می‌شود.`}
      >
        <InquiryForm mode="viewing" subject={property.name} />
      </Modal>
    </article>
  )
}
