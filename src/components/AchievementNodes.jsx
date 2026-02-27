import { useMemo, useRef, useState } from 'react'

const initialNodes = [
  { id: 'py-root', label: 'Python', x: 150, y: 120 },
  { id: 'py-a', label: 'Backend', x: 60, y: 230 },
  { id: 'py-b', label: 'Data + Auth', x: 240, y: 230 },
  { id: 'py-a1', label: 'API Design', x: 20, y: 350 },
  { id: 'py-a2', label: 'Async Workers', x: 100, y: 350 },
  { id: 'py-b1', label: 'PostgreSQL', x: 200, y: 350 },
  { id: 'py-b2', label: 'RBAC', x: 290, y: 350 },

  { id: 'cpp-root', label: 'C++', x: 540, y: 120 },
  { id: 'cpp-a', label: 'Desktop Core', x: 450, y: 230 },
  { id: 'cpp-b', label: 'Architecture', x: 640, y: 230 },
  { id: 'cpp-a1', label: 'Native Modules', x: 405, y: 350 },
  { id: 'cpp-a2', label: 'Performance', x: 495, y: 350 },
  { id: 'cpp-b1', label: 'Plugins', x: 595, y: 350 },
  { id: 'cpp-b2', label: 'Diagnostics', x: 680, y: 350 },

  { id: 'c-root', label: 'C', x: 930, y: 120 },
  { id: 'c-a', label: 'System Layer', x: 840, y: 230 },
  { id: 'c-b', label: 'Defense', x: 1020, y: 230 },
  { id: 'c-a1', label: 'Process', x: 785, y: 350 },
  { id: 'c-a2', label: 'Memory', x: 875, y: 350 },
  { id: 'c-b1', label: 'Integrity', x: 975, y: 350 },
  { id: 'c-b2', label: 'Protection', x: 1060, y: 350 },

  { id: 'sec-root', label: 'Cybersecurity', x: 1320, y: 120 },
  { id: 'sec-a', label: 'Detection', x: 1240, y: 230 },
  { id: 'sec-b', label: 'Response', x: 1415, y: 230 },
  { id: 'sec-a1', label: 'Threat Signals', x: 1190, y: 350 },
  { id: 'sec-a2', label: 'Behavior Rules', x: 1275, y: 350 },
  { id: 'sec-b1', label: 'Triage', x: 1375, y: 350 },
  { id: 'sec-b2', label: 'Hardening', x: 1460, y: 350 },
]

const edges = [
  ['py-root', 'py-a'],
  ['py-root', 'py-b'],
  ['py-a', 'py-a1'],
  ['py-a', 'py-a2'],
  ['py-b', 'py-b1'],
  ['py-b', 'py-b2'],

  ['cpp-root', 'cpp-a'],
  ['cpp-root', 'cpp-b'],
  ['cpp-a', 'cpp-a1'],
  ['cpp-a', 'cpp-a2'],
  ['cpp-b', 'cpp-b1'],
  ['cpp-b', 'cpp-b2'],

  ['c-root', 'c-a'],
  ['c-root', 'c-b'],
  ['c-a', 'c-a1'],
  ['c-a', 'c-a2'],
  ['c-b', 'c-b1'],
  ['c-b', 'c-b2'],

  ['sec-root', 'sec-a'],
  ['sec-root', 'sec-b'],
  ['sec-a', 'sec-a1'],
  ['sec-a', 'sec-a2'],
  ['sec-b', 'sec-b1'],
  ['sec-b', 'sec-b2'],
]

const NODE_WIDTH = 112
const NODE_HEIGHT = 38

function AchievementNodes() {
  const [nodes, setNodes] = useState(initialNodes)
  const [draggingNode, setDraggingNode] = useState(null)
  const [draggingPan, setDraggingPan] = useState(null)
  const canvasRef = useRef(null)

  const map = useMemo(() => {
    const result = {}
    nodes.forEach((n) => {
      result[n.id] = n
    })
    return result
  }, [nodes])

  const onNodePointerDown = (event, node) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return

    event.currentTarget.setPointerCapture(event.pointerId)
    setDraggingNode({
      id: node.id,
      offsetX: event.clientX - node.x,
      offsetY: event.clientY - node.y,
    })
  }

  const onCanvasPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button === 2) {
      event.preventDefault()
      event.currentTarget.setPointerCapture(event.pointerId)
      setDraggingPan({ lastX: event.clientX, lastY: event.clientY })
    }
  }

  const onPointerMove = (event) => {
    if (draggingNode) {
      const nextX = event.clientX - draggingNode.offsetX
      const nextY = event.clientY - draggingNode.offsetY

      setNodes((prev) =>
        prev.map((item) => (item.id === draggingNode.id ? { ...item, x: nextX, y: nextY } : item)),
      )
      return
    }

    if (draggingPan && canvasRef.current) {
      const dx = event.clientX - draggingPan.lastX
      const dy = event.clientY - draggingPan.lastY

      canvasRef.current.scrollLeft -= dx
      canvasRef.current.scrollTop -= dy
      setDraggingPan({ lastX: event.clientX, lastY: event.clientY })
    }
  }

  const stopDrag = () => {
    setDraggingNode(null)
    setDraggingPan(null)
  }

  return (
    <section className="nodes-panel">
      <div className="panel-head">
        <h2>redevil achievements</h2>
      </div>

      <div
        ref={canvasRef}
        className={draggingPan ? 'nodes-canvas panning' : 'nodes-canvas'}
        onPointerDown={onCanvasPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onContextMenu={(event) => event.preventDefault()}
      >
        <svg className="node-lines" aria-hidden="true">
          {edges.map(([from, to]) => {
            const a = map[from]
            const b = map[to]
            if (!a || !b) return null

            return (
              <line
                key={`${from}-${to}`}
                x1={a.x + NODE_WIDTH / 2}
                y1={a.y + NODE_HEIGHT / 2}
                x2={b.x + NODE_WIDTH / 2}
                y2={b.y + NODE_HEIGHT / 2}
              />
            )
          })}
        </svg>

        {nodes.map((node) => (
          <button
            key={node.id}
            type="button"
            className="graph-node"
            style={{ transform: `translate(${node.x}px, ${node.y}px)` }}
            onPointerDown={(event) => onNodePointerDown(event, node)}
          >
            {node.label}
          </button>
        ))}
      </div>
    </section>
  )
}

export default AchievementNodes
