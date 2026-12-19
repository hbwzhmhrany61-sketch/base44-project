import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import PropertyCard from '../components/PropertyCard.jsx'
import { CITIES, PRICE_RANGES, PROPERTY_TYPES, properties } from '../data/properties.js'
import { fa } from '../utils/fa.js'
import { Close, Search } from '../components/icons.jsx'

const BED_OPTIONS = ['1', '2', '3', '4', '5']
const BATH_OPTIONS = ['1', '2', '3', '4', '5']

const SORTS = [
  { id: 'featured', label: 'منتخب‌ها ابتدا' },
  { id: 'price-asc', label: 'ارزان‌ترین' },
  { id: 'price-desc', label: 'گران‌ترین' },
  { id: 'size-desc', label: 'بزرگ‌ترین' },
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
    filters.beds && { key: 'beds', label: `${fa(filters.beds)}+ خواب` },
    filters.baths && { key: 'baths', label: `${fa(filters.baths)}+ سرویس` },
    filters.q && { key: 'q', label: `«${filters.q}»` },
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
          <p className="eyebrow">مجموعه</p>
          <h1 className="page-hero__title">املاک</h1>
          <p className="page-hero__lead">
            هشت خانه استثنایی، هر یک برگزیده برای معماری، موقعیت و ارزش پایدار. مجموعه را
            محدود کنید تا همان یکی را پیدا کنید که مناسب شماست.
          </p>
        </div>
      </div>

      <div className="properties-page">
        <div className="container">
          <div className="filter-bar">
            <div className="filter-bar__grid">
              <div className="field field--search">
                <label className="field__label" htmlFor="filter-q">
                  جست‌وجو
                </label>
                <div className="field__wrap">
                  <Search size={16} />
                  <input
                    id="filter-q"
                    type="search"
                    value={filters.q}
                    onChange={(event) => setFilter('q', event.target.value)}
                    placeholder="نام یا موقعیت"
                  />
                </div>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="filter-location">
                  موقعیت
                </label>
                <select
                  id="filter-location"
                  value={filters.location}
                  onChange={(event) => setFilter('location', event.target.value)}
                >
                  <option value="">همه موقعیت‌ها</option>
                  {CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="filter-type">
                  نوع
                </label>
                <select
                  id="filter-type"
                  value={filters.type}
                  onChange={(event) => setFilter('type', event.target.value)}
                >
                  <option value="">همه انواع</option>
                  {PROPERTY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="filter-price">
                  قیمت
                </label>
                <select
                  id="filter-price"
                  value={filters.price}
                  onChange={(event) => setFilter('price', event.target.value)}
                >
                  <option value="">همه قیمت‌ها</option>
                  {PRICE_RANGES.map((range) => (
                    <option key={range.id} value={range.id}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="filter-beds">
                  خواب
                </label>
                <select
                  id="filter-beds"
                  value={filters.beds}
                  onChange={(event) => setFilter('beds', event.target.value)}
                >
                  <option value="">هر تعداد</option>
                  {BED_OPTIONS.map((value) => (
                    <option key={value} value={value}>
                      {fa(value)}+
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="filter-baths">
                  سرویس
                </label>
                <select
                  id="filter-baths"
                  value={filters.baths}
                  onChange={(event) => setFilter('baths', event.target.value)}
                >
                  <option value="">هر تعداد</option>
                  {BATH_OPTIONS.map((value) => (
                    <option key={value} value={value}>
                      {fa(value)}+
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="filter-sort">
                  مرتب‌سازی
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
              <strong>{fa(results.length)}</strong> ملک
            </p>

            {activeChips.length > 0 && (
              <div className="results-active">
                {activeChips.map((chip) => (
                  <span className="chip" key={chip.key}>
                    {chip.label}
                    <button
                      type="button"
                      onClick={() => setFilter(chip.key, '')}
                      aria-label={`حذف فیلتر ${chip.label}`}
                    >
                      <Close size={12} />
                    </button>
                  </span>
                ))}
                <button type="button" className="text-link" onClick={clearAll}>
                  پاک کردن همه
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
              <h3>هیچ ملکی با این فیلترها مطابقت ندارد</h3>
              <p>
                بازه قیمت را گسترده‌تر کنید یا یک موقعیت را بردارید — یا بگویید به دنبال چه
                هستید تا خارج از بازار برایتان جست‌وجو کنیم.
              </p>
              <button type="button" className="btn btn--outline" onClick={clearAll}>
                پاک کردن فیلترها
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
