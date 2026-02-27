import { treeMaps } from '../data/profile'

function Node({ item }) {
  return (
    <li>
      <div className="node-label">{item.name}</div>
      {item.children?.length ? (
        <ul>
          {item.children.map((child) => (
            <Node item={child} key={child.name} />
          ))}
        </ul>
      ) : null}
    </li>
  )
}

function AchievementTree() {
  return (
    <section className="panel">
      <div className="panel-head">
        <h2>redevil achievements</h2>
        <p>Branch structure: 1 root - 2 branches - 4 leaves (for each track)</p>
      </div>

      <div className="tree-grid">
        {treeMaps.map((tree) => (
          <article className="tree-card" key={tree.name}>
            <h3>{tree.name}</h3>
            <div className="tree-wrap">
              <ul className="org-tree">
                <Node
                  item={{
                    name: tree.root,
                    children: tree.children,
                  }}
                />
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default AchievementTree

