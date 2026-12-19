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
              Horizon Properties curates exceptional architectural homes and investment
              properties in prime locations — with the discretion and care a significant
              purchase deserves.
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
            <h2 className="footer__heading">Explore</h2>
            <ul className="footer__list">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer__heading">Contact</h2>
            <ul className="footer__list footer__contact">
              <li>
                <Phone size={15} />
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </li>
              <li>
                <Mail size={15} />
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
              <li>
                <Pin size={15} />
                <span>{CONTACT.address}</span>
              </li>
            </ul>
          </div>

          <div className="footer__newsletter">
            <h2 className="footer__heading">Stay Updated</h2>
            <p className="footer__desc">
              New listings, market notes and private previews — a considered email, once a
              month.
            </p>
            <form className="footer__form" onSubmit={onSubmit}>
              <label className="sr-only" htmlFor="newsletter-email">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Your email address"
                required
              />
              <button type="submit">Subscribe</button>
            </form>
            <p className={`footer__note${sent ? ' footer__note--ok' : ''}`} role="status">
              {sent
                ? 'Thank you — you are on the list.'
                : 'We send one considered update each month. Unsubscribe anytime.'}
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Horizon Properties. All rights reserved.</p>
          <p className="footer__tagline">Live. Invest. Belong.</p>
        </div>
      </div>
    </footer>
  )
}
