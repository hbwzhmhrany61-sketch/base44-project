import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'
import { fa } from '../utils/fa.js'
import { CONTACT, NAV_LINKS } from '../data/site.js'
import { ArrowRight, Mail, Phone } from './icons.jsx'

export default function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const solid = scrolled || open || pathname !== '/'

  return (
    <>
      <header
        className={`site-header${solid ? ' site-header--solid' : ''}${open ? ' is-open' : ''}`}
      >
        <div className="container site-header__inner">
          <Logo />

          <nav className="site-nav" aria-label="منوی اصلی">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `site-nav__link${isActive ? ' is-active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <a className="header-phone" href={CONTACT.phoneHref}>
              <Phone size={15} />
              {CONTACT.phone}
            </a>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'بستن منو' : 'بازکردن منو'}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="nav-toggle__bars">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu${open ? ' is-open' : ''}`}
        aria-hidden={!open}
      >
        <nav className="mobile-menu__nav" aria-label="منوی موبایل">
          {NAV_LINKS.map((link, index) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              tabIndex={open ? 0 : -1}
              className={({ isActive }) =>
                `mobile-menu__link${isActive ? ' is-active' : ''}`
              }
            >
              <span>{fa(index + 1).padStart(2, '۰')}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="mobile-menu__foot">
          <a href={CONTACT.phoneHref} tabIndex={open ? 0 : -1}>
            <Phone size={15} /> {CONTACT.phone}
          </a>
          <a href={`mailto:${CONTACT.email}`} tabIndex={open ? 0 : -1}>
            <Mail size={15} /> {CONTACT.email}
          </a>
          <NavLink
            to="/contact"
            tabIndex={open ? 0 : -1}
            className="btn btn--light"
            style={{ marginTop: 8 }}
          >
            رزرو مشاوره <ArrowRight size={15} />
          </NavLink>
        </div>
      </div>
    </>
  )
}
