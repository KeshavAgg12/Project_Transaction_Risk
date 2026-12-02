import '../ui/Table.css'
import Card from '../ui/Card.jsx'
import { describeStatus } from '../../utils/pipelineHelpers.js'
import { formatDate, formatNumber } from '../../utils/formatters.js'

export default function RunHistory({ runs }) {
  return (
    <Card title="Run history" spaced>
      <div className="tablewrap">
        <table>
          <thead>
            <tr><th>Run ID</th><th>Started</th><th>Rows</th><th>Model</th><th>Status</th></tr>
          </thead>
          <tbody>
            {runs.map((run) => {
              const status = describeStatus(run.status)

              return (
                <tr key={run.run_id} className="row-static">
                  <td>{run.run_id}</td>
                  <td>{formatDate(run.started_at)}</td>
                  <td>{formatNumber(run.total_rows)}</td>
                  <td>{run.model_version}</td>
                  <td className={status.css}>{status.label}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
