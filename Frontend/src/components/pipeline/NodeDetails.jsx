import '../ui/DescriptionList.css'
import Card from '../ui/Card.jsx'
import { describeStatus } from '../../utils/pipelineHelpers.js'
import { formatDuration, formatNumber } from '../../utils/formatters.js'

export default function NodeDetails({ node }) {
  const status = describeStatus(node.status)

  return (
    <Card title={node.name}>
      <dl className="dl">
        <dt>Status</dt><dd className={status.css}>{status.label}</dd>
        <dt>Rows in</dt><dd>{formatNumber(node.rows_in)}</dd>
        <dt>Rows out</dt><dd>{formatNumber(node.rows_out)}</dd>
        <dt>Duration</dt><dd>{formatDuration(node.duration_ms)}</dd>
        <dt>Errors</dt><dd>{node.error_count}</dd>
        <dt>Message</dt><dd>{node.message || '—'}</dd>
      </dl>
    </Card>
  )
}
