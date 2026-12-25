import profile from './data/profile.json'
import avatar from './assets/avt.jpg'
import './App.css'

const skillGroups = [
  ['Languages', profile.skills.languages],
  ['Frontend', profile.skills.frontend],
  ['Backend', profile.skills.backend],
  ['Data', profile.skills.database],
  ['Tools', profile.skills.tools],
]

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>
}

function App() {
  const { personal, education, projects, socials, competitiveProgramming } = profile

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Phuc Le, home">PL<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a className="nav-contact" href={`mailto:${personal.email}`}>Let’s talk <ArrowIcon /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> OPEN TO OPPORTUNITIES <span className="eyebrow-line" /></p>
            <h1>Building useful<br /><span className="serif">things for</span> the web.</h1>
            <p className="hero-intro">I’m <strong>{personal.fullName}</strong>, a software engineering student and aspiring full-stack developer based in {personal.location}.</p>
            <div className="hero-actions">
              <a className="button button-dark" href={`mailto:${personal.email}`}>Get in touch <ArrowIcon /></a>
              <a className="text-link" href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-meta"><span>React · Node.js · PostgreSQL</span><span>01 / PORTFOLIO</span></div>
          </div>
          <div className="portrait-wrap">
            <div className="portrait-backdrop" />
            <img className="portrait" src={avatar} alt={`Portrait of ${personal.name}`} />
            <div className="portrait-caption"><span>PHÚC LÊ</span><span>HO CHI MINH CITY, VN</span></div>
            <div className="portrait-note"><span>✳</span> Curious by nature<br />Builder by practice</div>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO DISCOVER</a>
        </section>

        <section className="about section" id="about">
          <div className="section-kicker"><span>01</span> A LITTLE ABOUT ME</div>
          <div className="about-content">
            <h2>Learning by making.<br /><span className="serif">Growing with every build.</span></h2>
            <div className="about-text"><p>{personal.summary}</p><p>{personal.introduction}</p><a className="inline-link" href={socials.github} target="_blank" rel="noreferrer">Find me on GitHub <ArrowIcon /></a></div>
          </div>
          <div className="interest-grid">{profile.about.map((item, index) => <div className="interest" key={item}><span className="interest-index">0{index + 1}</span><p>{item}</p></div>)}</div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-heading"><div><div className="section-kicker"><span>02</span> SELECTED WORK</div><h2>Things I’ve <span className="serif">built.</span></h2></div><p>A few projects that show what I’m learning and where I’m headed.</p></div>
          <div className="project-list">{projects.map((project, index) => <article className="project-card" key={project.id}>
            <div className={`project-art art-${index + 1}`}><span className="art-number">0{index + 1}</span>{index === 0 ? <div className="learning-art"><span className="art-spark">✳</span><span>LEARN<br />WITH<br />PURPOSE</span><i /></div> : index === 1 ? <div className="timer-art"><span>FOCUS MODE</span><strong>25<span>:</span>00</strong><i>◌</i></div> : <div className="code-art"><span>class Solution {'{'}</span><span>&nbsp; solve(problem) {'{'}</span><span>&nbsp;&nbsp; return <b>clarity</b></span><span>&nbsp; {'}'}</span><span>{'}'}</span></div>}</div>
            <div className="project-info"><div className="project-topline"><span>{project.category}</span><span>0{index + 1} / 03</span></div><h3>{project.name}</h3><p>{project.description}</p>{project.features && <ul className="feature-list">{project.features.slice(0, 3).map(feature => <li key={feature}>{feature}</li>)}</ul>}<div className="tag-list">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>{project.links?.leetcode && <a className="inline-link project-link" href={project.links.leetcode} target="_blank" rel="noreferrer">View profile <ArrowIcon /></a>}</div>
          </article>)}</div>
        </section>

        <section className="skills section" id="skills">
          <div className="section-kicker"><span>03</span> MY TOOLKIT</div><div className="skills-heading"><h2>Tools of the <span className="serif">trade.</span></h2><p>Technologies I use to turn ideas into working software.</p></div>
          <div className="skill-grid">{skillGroups.map(([label, items], index) => <div className="skill-group" key={label}><span className="skill-index">0{index + 1}</span><h3>{label}</h3><div className="skill-items">{items.map(skill => <span key={skill}>{skill}</span>)}</div></div>)}</div>
        </section>

        <section className="education section">
          <div className="section-kicker"><span>04</span> CURRENTLY</div><div className="education-row"><div><h2>Studying the craft.</h2><p>{education.major}</p></div><div className="school">{education.university}<span>Ho Chi Minh City, Vietnam</span></div></div>
          <a className="leetcode-strip" href={competitiveProgramming.profileUrl} target="_blank" rel="noreferrer"><span className="leetcode-mark">⌘</span><span><strong>Keeping my problem-solving sharp</strong><small>{competitiveProgramming.platform} · {competitiveProgramming.username}</small></span><span className="strip-arrow"><ArrowIcon /></span></a>
        </section>

        <section className="contact section" id="contact"><div className="section-kicker"><span>05</span> NEXT STEPS</div><h2>Have something<br /><span className="serif">in mind?</span></h2><p>I’m always glad to connect about internships, opportunities, or interesting projects.</p><a className="button button-light" href={`mailto:${personal.email}`}>Say hello <ArrowIcon /></a><span className="contact-stamp">LET’S<br />BUILD<br />SOMETHING <i>✳</i></span></section>
      </main>

      <footer className="footer"><a className="wordmark" href="#home">PL<span>.</span></a><span>© {new Date().getFullYear()} {personal.name}</span><div className="footer-links"><a href={socials.github} target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a><a href={socials.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a><a href={`mailto:${personal.email}`}>Email <ArrowIcon /></a></div></footer>
    </div>
  )
}

export default App
