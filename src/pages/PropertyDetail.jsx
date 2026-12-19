import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Gallery from '../components/Gallery.jsx'
import Modal from '../components/Modal.jsx'
import InquiryForm from '../components/InquiryForm.jsx'
import PropertyCard from '../components/PropertyCard.jsx'
import { getProperty, getSimilar } from '../data/properties.js'
import { getAgent } from '../data/site.js'
import { useFavorites } from '../context/FavoritesContext.jsx'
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
          <p className="eyebrow">Not found</p>
          <h1 className="page-hero__title">This property is no longer listed</h1>
          <p className="page-hero__lead">
            The home you were looking for may have been sold or withdrawn. Explore the current
            collection instead.
          </p>
          <Link to="/properties" className="btn btn--light" style={{ marginTop: 12 }}>
            Back to properties <ArrowRight size={15} />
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
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/properties">Properties</Link>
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
                <span>Built {property.year}</span>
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
                {saved ? 'Saved' : 'Save'}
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
                  <p className="spec__value">{property.beds}</p>
                  <p className="spec__label">Bedrooms</p>
                </div>
              </div>
              <div className="spec">
                <Bath size={22} />
                <div>
                  <p className="spec__value">{property.baths}</p>
                  <p className="spec__label">Bathrooms</p>
                </div>
              </div>
              <div className="spec">
                <Area size={22} />
                <div>
                  <p className="spec__value">{property.sqft.toLocaleString('en-US')}</p>
                  <p className="spec__label">Square feet</p>
                </div>
              </div>
              <div className="spec">
                <Building size={22} />
                <div>
                  <p className="spec__value">{property.lot}</p>
                  <p className="spec__label">Lot</p>
                </div>
              </div>
            </div>

            <section className="block">
              <h2 className="block__title">About this property</h2>
              <div className="block__text">
                <p>{property.summary}</p>
                {property.description.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section className="block">
              <h2 className="block__title">Key features</h2>
              <ul className="feature-list">
                {property.features.map((feature) => (
                  <li key={feature}>
                    <Check size={15} /> {feature}
                  </li>
                ))}
              </ul>
            </section>

            <section className="block">
              <h2 className="block__title">Amenities</h2>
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
                <a href={`mailto:${agent.email}`}>
                  <Mail size={15} /> {agent.email}
                </a>
              </div>

              <div className="side-actions">
                <button
                  type="button"
                  className="btn btn--dark btn--block"
                  onClick={() => setModal('contact')}
                >
                  Contact agent
                </button>
                <button
                  type="button"
                  className="btn btn--outline btn--block"
                  onClick={() => setModal('viewing')}
                >
                  Schedule a viewing
                </button>
              </div>

              <p className="side-note">
                Reference {property.id.slice(0, 8).toUpperCase()} · Viewings by appointment
              </p>
            </div>
          </aside>
        </div>

        <section className="similar" aria-labelledby="similar-title">
          <div className="section-head">
            <div className="section-head__text">
              <p className="eyebrow">You may also like</p>
              <h2 className="section-title" id="similar-title">
                Similar properties
              </h2>
            </div>
            <Link to="/properties" className="text-link">
              View all <ArrowRight size={14} />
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
          <span>{property.beds} bd · {property.baths} ba · {property.sqft.toLocaleString('en-US')} sq ft</span>
        </div>
        <div className="mobile-bar__actions">
          <button
            type="button"
            className="icon-btn"
            aria-pressed={saved}
            aria-label={saved ? 'Remove from saved' : 'Save property'}
            onClick={() => toggle(property.id)}
          >
            <Heart size={17} filled={saved} />
          </button>
          <button
            type="button"
            className="btn btn--dark btn--sm"
            onClick={() => setModal('contact')}
          >
            Contact agent
          </button>
        </div>
      </div>

      <Modal
        open={modal === 'contact'}
        onClose={() => setModal(null)}
        title={`Enquire about ${property.name}`}
        lead={`${agent.name} handles this property and will reply within one business day.`}
      >
        <InquiryForm mode="contact" subject={property.name} />
      </Modal>

      <Modal
        open={modal === 'viewing'}
        onClose={() => setModal(null)}
        title="Schedule a viewing"
        lead={`Private viewings of ${property.name} are arranged around your schedule.`}
      >
        <InquiryForm mode="viewing" subject={property.name} />
      </Modal>
    </article>
  )
}
