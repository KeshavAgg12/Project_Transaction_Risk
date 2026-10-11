import '../ui/DescriptionList.css'
import Card from '../ui/Card.jsx'
import { describeStatus } from '../../utils/pipelineHelpers.js'
import { formatDate, formatDuration, formatNumber } from '../../utils/formatters.js'

export default function RunSummary({ run }) {
  const status = describeStatus(run.status)
  const duration = new Date(run.finished_at) - new Date(run.started_at)

  return (
    <Card title="Latest run">
      <dl className="dl">
        <dt>Run ID</dt><dd>{run.run_id}</dd>
        <dt>Status</dt><dd className={status.css}>{status.label}</dd>
        <dt>Started</dt><dd>{formatDate(run.started_at)}</dd>
        <dt>Total time</dt><dd>{formatDuration(duration)}</dd>
        <dt>Rows</dt><dd>{formatNumber(run.total_rows)}</dd>
        <dt>Model</dt><dd>{run.model_version}</dd>
      </dl>
    </Card>
  )
}
