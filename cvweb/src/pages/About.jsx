import profile from '../data/profile.json'
import ArrowIcon from '../components/ArrowIcon'

function About() {
  const { personal, socials } = profile

  return (
    <section className="about section page-section" id="about">
      <div className="section-kicker"><span>01</span> A LITTLE ABOUT ME</div>
      <div className="about-content">
        <h1>Learning by making.<br /><span className="serif">Growing with every build.</span></h1>
        <div className="about-text"><p>{personal.summary}</p><p>{personal.introduction}</p><a className="inline-link" href={socials.github} target="_blank" rel="noreferrer">Find me on GitHub <ArrowIcon /></a></div>
      </div>
      <div className="interest-grid">{profile.about.map((item, index) => <div className="interest" key={item}><span className="interest-index">0{index + 1}</span><p>{item}</p></div>)}</div>
    </section>
  )
}

export default About
