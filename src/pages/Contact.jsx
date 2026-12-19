import InquiryForm from '../components/InquiryForm.jsx'
import { CONTACT } from '../data/site.js'
import { Mail, Phone, Pin } from '../components/icons.jsx'

export default function Contact() {
  return (
    <>
      <div className="page-hero">
        <div className="page-hero__bg">
          <img
            src="/images/properties/oceanfront-residence.jpg"
            alt=""
            width="1200"
            height="800"
            aria-hidden="true"
          />
        </div>
        <div className="container page-hero__inner">
          <p className="eyebrow">Contact</p>
          <h1 className="page-hero__title">Let’s find the right home</h1>
          <p className="page-hero__lead">
            Tell us what you are looking for — a first home, a second, or a portfolio. We reply
            within one business day.
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container contact-grid">
          <div className="contact-card">
            <div>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.7rem, 2.6vw, 2.2rem)' }}>
                Send an enquiry
              </h2>
              <p className="section-lead" style={{ marginTop: 10 }}>
                Every message is read by an advisor, not a queue.
              </p>
            </div>
            <InquiryForm mode="contact" />
          </div>

          <aside className="contact-aside">
            <h3>Horizon Properties</h3>
            <ul className="contact-list" style={{ color: 'inherit' }}>
              <li style={{ color: 'var(--ivory)' }}>
                <Phone size={16} />
                <div>
                  <span>Telephone</span>
                  <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
                </div>
              </li>
              <li style={{ color: 'var(--ivory)' }}>
                <Mail size={16} />
                <div>
                  <span>Email</span>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </div>
              </li>
              <li style={{ color: 'var(--ivory)' }}>
                <Pin size={16} />
                <div>
                  <span>Office</span>
                  {CONTACT.address}
                </div>
              </li>
            </ul>

            <p>
              Private appointments are available outside office hours by arrangement. {CONTACT.hours}.
            </p>

            <div className="contact-aside__media">
              <img
                src="/images/about-main.jpg"
                alt="Horizon Properties office surroundings"
                width="800"
                height="500"
                loading="lazy"
                decoding="async"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
