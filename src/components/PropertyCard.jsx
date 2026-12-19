import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { Bath, Bed, Area, Heart, Pin } from './icons.jsx'

export default function PropertyCard({ property, variant = 'dark', index = 0 }) {
  const { isFavorite, toggle } = useFavorites()
  const saved = isFavorite(property.id)

  return (
    <article
      className={`property-card property-card--${variant} fade-in`}
      style={{ '--i': index }}
    >
      <Link
        to={`/properties/${property.slug}`}
        className="property-card__media"
        aria-label={`View ${property.name}`}
      >
        <img
          src={property.image}
          alt={`${property.name} in ${property.location}`}
          width="800"
          height="600"
          loading="lazy"
          decoding="async"
        />
        <span className="property-card__type">{property.type}</span>
      </Link>

      <button
        type="button"
        className="property-card__fav"
        aria-pressed={saved}
        aria-label={saved ? `Remove ${property.name} from saved` : `Save ${property.name}`}
        onClick={() => toggle(property.id)}
      >
        <Heart size={17} filled={saved} />
      </button>

      <div className="property-card__body">
        <p className="property-card__price">{property.priceLabel}</p>
        <h3 className="property-card__name">
          <Link to={`/properties/${property.slug}`}>{property.name}</Link>
        </h3>
        <p className="property-card__location">
          <Pin size={13} />
          {property.location}
        </p>
        <div className="property-card__meta">
          <span>
            <Bed size={14} /> {property.beds} Beds
          </span>
          <span>
            <Bath size={14} /> {property.baths} Baths
          </span>
          <span>
            <Area size={14} /> {property.sqft.toLocaleString('en-US')} Sq Ft
          </span>
        </div>
      </div>
    </article>
  )
}
