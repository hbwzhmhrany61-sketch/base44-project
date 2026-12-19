import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CITIES, PRICE_RANGES, PROPERTY_TYPES } from '../data/properties.js'
import { ArrowRight } from './icons.jsx'

export default function SearchBar() {
  const navigate = useNavigate()
  const [location, setLocation] = useState('')
  const [type, setType] = useState('')
  const [price, setPrice] = useState('')

  const onSubmit = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (location) params.set('location', location)
    if (type) params.set('type', type)
    if (price) params.set('price', price)
    const query = params.toString()
    navigate(`/properties${query ? `?${query}` : ''}`)
  }

  return (
    <form className="search-bar" onSubmit={onSubmit} role="search" aria-label="Property search">
      <div className="search-field">
        <label className="search-field__label" htmlFor="search-location">
          Location
        </label>
        <select
          id="search-location"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
        >
          <option value="">Any Location</option>
          {CITIES.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      <div className="search-field">
        <label className="search-field__label" htmlFor="search-type">
          Property Type
        </label>
        <select
          id="search-type"
          value={type}
          onChange={(event) => setType(event.target.value)}
        >
          <option value="">Any Type</option>
          {PROPERTY_TYPES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="search-field">
        <label className="search-field__label" htmlFor="search-price">
          Price Range
        </label>
        <select
          id="search-price"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
        >
          <option value="">Any Price</option>
          {PRICE_RANGES.map((range) => (
            <option key={range.id} value={range.id}>
              {range.label}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className="btn btn--dark search-bar__submit">
        Search Properties <ArrowRight size={15} />
      </button>
    </form>
  )
}
