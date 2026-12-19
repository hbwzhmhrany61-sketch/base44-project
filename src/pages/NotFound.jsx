import { Link } from 'react-router-dom'
import { ArrowRight } from '../components/icons.jsx'

export default function NotFound() {
  return (
    <div className="page-hero" style={{ minHeight: '70vh', display: 'grid', placeItems: 'center' }}>
      <div className="container notfound" style={{ paddingBlock: 0 }}>
        <p className="notfound__code">404</p>
        <h1 className="page-hero__title">This page could not be found</h1>
        <p className="page-hero__lead" style={{ textAlign: 'center' }}>
          The link may be out of date. The collection is still where you left it.
        </p>
        <Link to="/properties" className="btn btn--light">
          Browse properties <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  )
}
