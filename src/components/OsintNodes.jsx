import { useMemo, useRef, useState } from 'react'

const osintNodesInitial = [
  { id: 'osint-root', label: 'OSINT', x: 980, y: 90 },

  { id: 'src', label: 'Data Sources', x: 360, y: 220 },
  { id: 'geo', label: 'Geolocation', x: 760, y: 220 },
  { id: 'soc', label: 'Social Intel', x: 1160, y: 220 },
  { id: 'threat', label: 'Threat Intel', x: 1560, y: 220 },

  { id: 'src-web', label: 'Web Archives', x: 220, y: 360 },
  { id: 'src-doc', label: 'Public Docs', x: 360, y: 360 },
  { id: 'src-meta', label: 'Metadata', x: 500, y: 360 },

  { id: 'geo-map', label: 'Map Correlation', x: 620, y: 360 },
  { id: 'geo-time', label: 'Time Pattern', x: 760, y: 360 },
  { id: 'geo-photo', label: 'Photo Clues', x: 900, y: 360 },

  { id: 'soc-handle', label: 'Handle Graph', x: 1020, y: 360 },
  { id: 'soc-network', label: 'Network Links', x: 1160, y: 360 },
  { id: 'soc-content', label: 'Content Signals', x: 1300, y: 360 },

  { id: 'thr-ioc', label: 'IOC Tracking', x: 1420, y: 360 },
  { id: 'thr-c2', label: 'Infra Mapping', x: 1560, y: 360 },
  { id: 'thr-campaign', label: 'Campaigns', x: 1700, y: 360 },

  { id: 'ops-verify', label: 'Verification', x: 700, y: 520 },
  { id: 'ops-report', label: 'Reporting', x: 980, y: 520 },
  { id: 'ops-opsec', label: 'OPSEC', x: 1260, y: 520 },
]

const osintEdges = [
  ['osint-root', 'src'],
  ['osint-root', 'geo'],
  ['osint-root', 'soc'],
  ['osint-root', 'threat'],

  ['src', 'src-web'],
  ['src', 'src-doc'],
  ['src', 'src-meta'],

  ['geo', 'geo-map'],
  ['geo', 'geo-time'],
  ['geo', 'geo-photo'],

  ['soc', 'soc-handle'],
  ['soc', 'soc-network'],
  ['soc', 'soc-content'],

  ['threat', 'thr-ioc'],
  ['threat', 'thr-c2'],
  ['threat', 'thr-campaign'],

  ['src-meta', 'ops-verify'],
  ['geo-time', 'ops-verify'],
  ['soc-network', 'ops-report'],
  ['thr-campaign', 'ops-report'],
  ['soc-content', 'ops-opsec'],
  ['thr-c2', 'ops-opsec'],
]

const NODE_WIDTH = 140
const NODE_HEIGHT = 42

function OsintNodes() {
  const [nodes, setNodes] = useState(osintNodesInitial)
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
        <h2>OSINT map</h2>
      </div>

      <div
        ref={canvasRef}
        className={draggingPan ? 'nodes-canvas osint-canvas panning' : 'nodes-canvas osint-canvas'}
        onPointerDown={onCanvasPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onContextMenu={(event) => event.preventDefault()}
      >
        <svg className="node-lines osint-lines" aria-hidden="true">
          {osintEdges.map(([from, to]) => {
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
            className="graph-node osint-node"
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

export default OsintNodes
