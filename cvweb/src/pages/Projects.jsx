import profile from '../data/profile.json'
import ArrowIcon from '../components/ArrowIcon'

function ProjectArtwork({ index }) {
  return (
    <div className={`project-art art-${index + 1}`}>
      <span className="art-number">0{index + 1}</span>
      {index === 0 ? <div className="learning-art"><span className="art-spark">✳</span><span>LEARN<br />WITH<br />PURPOSE</span><i /></div> : index === 1 ? <div className="timer-art"><span>FOCUS MODE</span><strong>25<span>:</span>00</strong><i>◌</i></div> : <div className="code-art"><span>class Solution {'{'}</span><span>&nbsp; solve(problem) {'{'}</span><span>&nbsp;&nbsp; return <b>clarity</b></span><span>&nbsp; {'}'}</span><span>{'}'}</span></div>}
    </div>
  )
}

function Projects() {
  const { projects } = profile

  return (
    <section className="projects section page-section" id="projects">
      <div className="section-heading"><div><div className="section-kicker"><span>01</span> SELECTED WORK</div><h1>Things I’ve <span className="serif">built.</span></h1></div><p>A few projects that show what I’m learning and where I’m headed.</p></div>
      <div className="project-list">{projects.map((project, index) => <article className="project-card" key={project.id}>
        <ProjectArtwork index={index} />
        <div className="project-info"><div className="project-topline"><span>{project.category}</span><span>0{index + 1} / 0{projects.length}</span></div><h2>{project.name}</h2><p>{project.description}</p>{project.features && <ul className="feature-list">{project.features.slice(0, 3).map(feature => <li key={feature}>{feature}</li>)}</ul>}<div className="tag-list">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>{project.links?.leetcode && <a className="inline-link project-link" href={project.links.leetcode} target="_blank" rel="noreferrer">View profile <ArrowIcon /></a>}</div>
      </article>)}</div>
    </section>
  )
}

export default Projects
