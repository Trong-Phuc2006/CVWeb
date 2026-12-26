import profile from '../data/profile.json'
import avatar from '../assets/avt.jpg'
import ArrowIcon from '../components/ArrowIcon'

function Home() {
  const { personal, education } = profile

  return (
    <>
      <section className="hero page-section" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> OPEN TO OPPORTUNITIES <span className="eyebrow-line" /></p>
          <h1>Building useful<br /><span className="serif">things for</span> the web.</h1>
          <p className="hero-intro">I’m <strong>{personal.fullName}</strong>, a software engineering student and aspiring full-stack developer based in {personal.location}.</p>
          <div className="hero-actions">
            <a className="button button-dark" href={`mailto:${personal.email}`}>Get in touch <ArrowIcon /></a>
            <p className="text-link">{education.major}</p>
          </div>
          <div className="hero-meta"><span>React · Node.js · PostgreSQL</span><span>01 / PORTFOLIO</span></div>
        </div>
        <div className="portrait-wrap">
          <div className="portrait-backdrop" />
          <img className="portrait" src={avatar} alt={`Portrait of ${personal.name}`} />
          <div className="portrait-caption"><span>PHÚC LÊ</span><span>HO CHI MINH CITY, VN</span></div>
          <div className="portrait-note"><span>✳</span> Curious by nature<br />Builder by practice</div>
        </div>
      </section>
      <section className="home-next section">
        <div className="section-kicker"><span>01</span> EXPLORE</div>
        <div className="home-next-links">
          <a href="/about">A little about me <ArrowIcon /></a>
          <a href="/projects">Selected projects <ArrowIcon /></a>
        </div>
      </section>
    </>
  )
}

export default Home
