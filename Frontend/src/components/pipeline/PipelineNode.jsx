import './PipelineNode.css'
import { describeStatus } from '../../utils/pipelineHelpers.js'
import { formatDuration, formatNumber } from '../../utils/formatters.js'

export default function PipelineNode({ node, selected, onSelect }) {
  const status = describeStatus(node.status)

  return (
    <button className={`node ${status.css} ${selected ? 'sel' : ''}`} onClick={onSelect} aria-label={`${node.name}, ${status.label}`}>
      <div className="row">
        <span className="node-title">{node.name}</span>
        <span className={`badge ${status.css}`}>{status.label}</span>
      </div>
      <small>
        Rows {formatNumber(node.rows_in)} → {formatNumber(node.rows_out)} · {formatDuration(node.duration_ms)} · Errors {node.error_count}
      </small>
    </button>
  )
}
