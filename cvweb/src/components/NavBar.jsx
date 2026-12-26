import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import profile from '../data/profile.json'
import ArrowIcon from './ArrowIcon'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="topbar">
      <NavLink className="wordmark" to="/" aria-label="Phuc Le, home" onClick={closeMenu}>PL<span>.</span></NavLink>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen(open => !open)}
      >
        <span /><span /><span />
      </button>
      <nav id="main-navigation" className={menuOpen ? 'navigation is-open' : 'navigation'} aria-label="Main navigation">
        <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
        <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        <NavLink to="/projects" onClick={closeMenu}>Projects</NavLink>
        <a className="nav-contact" href={`mailto:${profile.personal.email}`} onClick={closeMenu}>Let’s talk <ArrowIcon /></a>
      </nav>
    </header>
  )
}

export default Navbar
