import { Link } from 'react-router-dom'
import profile from '../data/profile.json'
import ArrowIcon from './ArrowIcon'

function Footer() {
  const { personal, socials } = profile

  return (
    <footer className="footer">
      <Link className="wordmark" to="/" aria-label="Phuc Le, home">PL<span>.</span></Link>
      <span>© {new Date().getFullYear()} {personal.name}</span>
      <div className="footer-links">
        <a href={socials.github} target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a>
        <a href={socials.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a>
        <a href={`mailto:${personal.email}`}>Email <ArrowIcon /></a>
      </div>
    </footer>
  )
}

export default Footer
