import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import PropertyCard from '../components/PropertyCard.jsx'
import { CITIES, PRICE_RANGES, PROPERTY_TYPES, properties } from '../data/properties.js'
import { Close, Search } from '../components/icons.jsx'

const BED_OPTIONS = ['1', '2', '3', '4', '5']
const BATH_OPTIONS = ['1', '2', '3', '4', '5']

const SORTS = [
  { id: 'featured', label: 'Featured first' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'size-desc', label: 'Largest first' },
]

export default function Properties() {
  const [params, setParams] = useSearchParams()

  const filters = {
    q: params.get('q') ?? '',
    location: params.get('location') ?? '',
    type: params.get('type') ?? '',
    price: params.get('price') ?? '',
    beds: params.get('beds') ?? '',
    baths: params.get('baths') ?? '',
    sort: params.get('sort') ?? 'featured',
  }

  const setFilter = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const clearAll = () => setParams(new URLSearchParams(), { replace: true })

  const results = useMemo(() => {
    const range = PRICE_RANGES.find((item) => item.id === filters.price)
    const query = filters.q.trim().toLowerCase()

    const list = properties.filter((property) => {
      if (filters.location && property.city !== filters.location) return false
      if (filters.type && property.type !== filters.type) return false
      if (range && !(property.price >= range.min && property.price < range.max)) return false
      if (filters.beds && property.beds < Number(filters.beds)) return false
      if (filters.baths && property.baths < Number(filters.baths)) return false
      if (query) {
        const haystack = `${property.name} ${property.location} ${property.type}`.toLowerCase()
        if (!haystack.includes(query)) return false
      }
      return true
    })

    switch (filters.sort) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price)
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price)
      case 'size-desc':
        return [...list].sort((a, b) => b.sqft - a.sqft)
      default:
        return [...list].sort((a, b) => Number(b.featured) - Number(a.featured) || b.price - a.price)
    }
  }, [filters.q, filters.location, filters.type, filters.price, filters.beds, filters.baths, filters.sort])

  const activeChips = [
    filters.location && { key: 'location', label: filters.location },
    filters.type && { key: 'type', label: filters.type },
    filters.price && {
      key: 'price',
      label: PRICE_RANGES.find((item) => item.id === filters.price)?.label ?? filters.price,
    },
    filters.beds && { key: 'beds', label: `${filters.beds}+ beds` },
    filters.baths && { key: 'baths', label: `${filters.baths}+ baths` },
    filters.q && { key: 'q', label: `“${filters.q}”` },
  ].filter(Boolean)

  return (
    <>
      <div className="page-hero">
        <div className="page-hero__bg">
          <img
            src="/images/properties/pacific-glass-house.jpg"
            alt=""
            width="1200"
            height="800"
            aria-hidden="true"
          />
        </div>
        <div className="container page-hero__inner">
          <p className="eyebrow">The Collection</p>
          <h1 className="page-hero__title">Properties</h1>
          <p className="page-hero__lead">
            Eight exceptional homes, each chosen for architecture, position and lasting value.
            Refine the collection to find the one that fits.
          </p>
        </div>
      </div>

      <div className="properties-page">
        <div className="container">
          <div className="filter-bar">
            <div className="filter-bar__grid">
              <div className="field field--search">
                <label className="field__label" htmlFor="filter-q">
                  Search
                </label>
                <div className="field__wrap">
                  <Search size={16} />
                  <input
                    id="filter-q"
                    type="search"
                    value={filters.q}
                    onChange={(event) => setFilter('q', event.target.value)}
                    placeholder="Name or location"
                  />
                </div>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="filter-location">
                  Location
                </label>
                <select
                  id="filter-location"
                  value={filters.location}
                  onChange={(event) => setFilter('location', event.target.value)}
                >
                  <option value="">Any location</option>
                  {CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="filter-type">
                  Type
                </label>
                <select
                  id="filter-type"
                  value={filters.type}
                  onChange={(event) => setFilter('type', event.target.value)}
                >
                  <option value="">Any type</option>
                  {PROPERTY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="filter-price">
                  Price
                </label>
                <select
                  id="filter-price"
                  value={filters.price}
                  onChange={(event) => setFilter('price', event.target.value)}
                >
                  <option value="">Any price</option>
                  {PRICE_RANGES.map((range) => (
                    <option key={range.id} value={range.id}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="filter-beds">
                  Beds
                </label>
                <select
                  id="filter-beds"
                  value={filters.beds}
                  onChange={(event) => setFilter('beds', event.target.value)}
                >
                  <option value="">Any</option>
                  {BED_OPTIONS.map((value) => (
                    <option key={value} value={value}>
                      {value}+
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="filter-baths">
                  Baths
                </label>
                <select
                  id="filter-baths"
                  value={filters.baths}
                  onChange={(event) => setFilter('baths', event.target.value)}
                >
                  <option value="">Any</option>
                  {BATH_OPTIONS.map((value) => (
                    <option key={value} value={value}>
                      {value}+
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="filter-sort">
                  Sort by
                </label>
                <select
                  id="filter-sort"
                  value={filters.sort}
                  onChange={(event) => setFilter('sort', event.target.value)}
                >
                  {SORTS.map((sort) => (
                    <option key={sort.id} value={sort.id}>
                      {sort.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="results-head">
            <p className="results-count">
              <strong>{results.length}</strong> {results.length === 1 ? 'property' : 'properties'}
            </p>

            {activeChips.length > 0 && (
              <div className="results-active">
                {activeChips.map((chip) => (
                  <span className="chip" key={chip.key}>
                    {chip.label}
                    <button
                      type="button"
                      onClick={() => setFilter(chip.key, '')}
                      aria-label={`Remove ${chip.label} filter`}
                    >
                      <Close size={12} />
                    </button>
                  </span>
                ))}
                <button type="button" className="text-link" onClick={clearAll}>
                  Clear all
                </button>
              </div>
            )}
          </div>

          {results.length > 0 ? (
            <div className="property-grid">
              {results.map((property, index) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  variant="light"
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Search size={30} />
              <h3>No properties match those filters</h3>
              <p>
                Try widening the price range or removing a location — or tell us what you are
                looking for and we will search off-market.
              </p>
              <button type="button" className="btn btn--outline" onClick={clearAll}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
