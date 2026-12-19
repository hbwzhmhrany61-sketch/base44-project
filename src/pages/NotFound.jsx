import { Link } from 'react-router-dom'
import { ArrowRight } from '../components/icons.jsx'

export default function NotFound() {
  return (
    <div className="page-hero" style={{ minHeight: '70vh', display: 'grid', placeItems: 'center' }}>
      <div className="container notfound" style={{ paddingBlock: 0 }}>
        <p className="notfound__code">۴۰۴</p>
        <h1 className="page-hero__title">این صفحه پیدا نشد</h1>
        <p className="page-hero__lead" style={{ textAlign: 'center' }}>
          شاید پیوند قدیمی شده باشد. مجموعه ما همان‌جاست که رهایش کردید.
        </p>
        <Link to="/properties" className="btn btn--light">
          مشاهده املاک <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  )
}
