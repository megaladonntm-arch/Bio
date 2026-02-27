const levels = [0, 1, 2, 3, 4]

const buildActivity = () => {
  const cells = []
  for (let row = 0; row < 7; row += 1) {
    for (let col = 0; col < 44; col += 1) {
      const score = (row * 7 + col * 3 + 11) % levels.length
      cells.push({ id: `${row}-${col}`, level: levels[score] })
    }
  }
  return cells
}

function ActivityGrid() {
  const activity = buildActivity()

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>1,420 contributions in the last year</h2>
      </div>

      <div className="activity-grid" role="img" aria-label="contribution heatmap">
        {activity.map((cell) => (
          <span key={cell.id} className={`cell level-${cell.level}`} />
        ))}
      </div>

      <div className="activity-legend">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <i key={level} className={`cell level-${level}`} aria-hidden="true" />
        ))}
        <span>More</span>
      </div>
    </section>
  )
}

export default ActivityGrid
