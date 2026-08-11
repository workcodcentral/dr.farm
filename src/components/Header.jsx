import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useModal } from '../context/ModalContext'
import styles from './Header.module.css'
import logoImg from '../assets/logo.png'

export default function Header() {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const { openQuote } = useModal()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navLinks = [
    { to: '/',          label: 'Home'      },
    { to: '/services',  label: 'Services'  },
    { to: '/process',   label: 'Process'   },
    { to: '/catalogue', label: 'Catalogue' },
    { to: '/contact',   label: 'Contact'   },
  ]

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <Link to="/" className={styles.logo}>
          <img src={logoImg} alt="Dr. Farm Fabricators and Engineering Works logo" width="114" height="114" />
        </Link>

        <nav className={styles.desktopNav}>
          {navLinks.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => isActive ? styles.active : ''}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.cta}>
          <Link to="/contact" className="btn btn-ghost">Contact</Link>
          <button className="btn" onClick={() => openQuote()}>Get a Quote</button>
          <button
            className={styles.hamburger}
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      <nav className={`${styles.mobileNav} ${mobileOpen ? styles.open : ''}`}>
        {navLinks.map(l => (
          <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)}>{l.label}</Link>
        ))}
      </nav>
    </>
  )
}
