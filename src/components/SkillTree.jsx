import { treeNodes } from '../data/profile'

function SkillTree() {
  return (
    <section className="panel tree-panel">
      <div className="panel-head">
        <h2>redevil Tree</h2>
        <p>Massive skill map with core engineering directions</p>
      </div>

      <div className="tree-trunk" aria-hidden="true" />

      <div className="branches">
        {treeNodes.map((node) => (
          <article className="branch" key={node.branch}>
            <h3>{node.branch}</h3>
            <ul>
              {node.leaves.map((leaf) => (
                <li key={leaf}>{leaf}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default SkillTree
