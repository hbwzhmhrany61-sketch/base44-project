import { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { CONTACT, NAV_LINKS, SOCIALS } from '../data/site.js'
import { ICONS, Mail, Phone, Pin } from './icons.jsx'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const onSubmit = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    setSent(true)
    setEmail('')
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo large />
            <p className="footer__desc">
              هورایزن خانه‌های شاخص معماری و املاک سرمایه‌گذاری را در بهترین موقعیت‌ها گزینش
              می‌کند — با همان محرمانگی و دقتی که یک خرید مهم شایسته آن است.
            </p>
            <div className="footer__socials">
              {SOCIALS.map((social) => {
                const Icon = ICONS[social.icon]
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={social.label}
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
          </div>

          <div>
            <h2 className="footer__heading">کاوش</h2>
            <ul className="footer__list">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer__heading">تماس</h2>
            <ul className="footer__list footer__contact">
              <li>
                <Phone size={15} />
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </li>
              <li>
                <Mail size={15} />
                <a href={`mailto:${CONTACT.email}`} dir="ltr">
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <Pin size={15} />
                <span>{CONTACT.address}</span>
              </li>
            </ul>
          </div>

          <div className="footer__newsletter">
            <h2 className="footer__heading">در جریان باشید</h2>
            <p className="footer__desc">
              فهرست‌های تازه، یادداشت‌های بازار و پیش‌نمایش‌های خصوصی — یک ایمیل سنجیده، ماهی
              یک بار.
            </p>
            <form className="footer__form" onSubmit={onSubmit}>
              <label className="sr-only" htmlFor="newsletter-email">
                نشانی ایمیل
              </label>
              <input
                id="newsletter-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="نشانی ایمیل شما"
                required
              />
              <button type="submit">عضویت</button>
            </form>
            <p className={`footer__note${sent ? ' footer__note--ok' : ''}`} role="status">
              {sent
                ? 'سپاسگزاریم — در فهرست ما هستید.'
                : 'ماهی یک به‌روزرسانی سنجیده می‌فرستیم. هر زمان بخواهید لغو کنید.'}
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear().toLocaleString('fa-IR', { useGrouping: false })} هورایزن. تمامی حقوق محفوظ است.</p>
          <p className="footer__tagline">زندگی. سرمایه‌گذاری. تعلق.</p>
        </div>
      </div>
    </footer>
  )
}
