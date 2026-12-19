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
          <p className="eyebrow">تماس</p>
          <h1 className="page-hero__title">خانه درست را با هم پیدا کنیم</h1>
          <p className="page-hero__lead">
            بگویید به دنبال چه هستید — خانه اول، خانه دوم یا یک سبد سرمایه‌گذاری. ظرف یک روز
            کاری پاسخ می‌دهیم.
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container contact-grid">
          <div className="contact-card">
            <div>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.7rem, 2.6vw, 2.2rem)' }}>
                ارسال درخواست
              </h2>
              <p className="section-lead" style={{ marginTop: 10 }}>
                هر پیام را یک مشاور می‌خواند، نه یک صف.
              </p>
            </div>
            <InquiryForm mode="contact" />
          </div>

          <aside className="contact-aside">
            <h3>هورایزن</h3>
            <ul className="contact-list" style={{ color: 'inherit' }}>
              <li style={{ color: 'var(--ivory)' }}>
                <Phone size={16} />
                <div>
                  <span>تلفن</span>
                  <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
                </div>
              </li>
              <li style={{ color: 'var(--ivory)' }}>
                <Mail size={16} />
                <div>
                  <span>ایمیل</span>
                  <a href={`mailto:${CONTACT.email}`} dir="ltr">
                    {CONTACT.email}
                  </a>
                </div>
              </li>
              <li style={{ color: 'var(--ivory)' }}>
                <Pin size={16} />
                <div>
                  <span>دفتر</span>
                  {CONTACT.address}
                </div>
              </li>
            </ul>

            <p>
              قرارهای خصوصی خارج از ساعت کاری با هماهنگی امکان‌پذیر است. {CONTACT.hours}.
            </p>

            <div className="contact-aside__media">
              <img
                src="/images/about-main.jpg"
                alt="فضای اطراف دفتر هورایزن"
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
