import { pinnedProjects } from '../data/profile'

function PinnedProjects() {
  return (
    <section className="panel">
      <div className="panel-head">
        <h2>Pinned</h2>
      </div>

      <div className="pins-grid">
        {pinnedProjects.map((project) => (
          <article className="pin-card" key={project.name}>
            <div className="pin-top">
              <h3>{project.name}</h3>
              <span>{project.visibility}</span>
            </div>
            <div className="pin-meta">
              <p>{project.stack}</p>
              <p>Stars: {project.stars}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default PinnedProjects
