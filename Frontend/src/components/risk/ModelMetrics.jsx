import './ModelMetrics.css'
import Card from '../ui/Card.jsx'
import { formatDate } from '../../utils/formatters.js'

const METRICS = [
  ['precision', 'Precision'], ['recall', 'Recall'], ['f1', 'F1 score'],
  ['pr_auc', 'PR-AUC'], ['roc_auc', 'ROC-AUC'], ['threshold', 'Decision threshold'],
]

export default function ModelMetrics({ model }) {
  return (
    <Card title="Model performance (held-out test set)" spaced>
      <p className="sub tight">
        {model.model_type} · version {model.version} · trained {formatDate(model.trained_at)}
      </p>
      <div className="metric-grid">
        {METRICS.map(([key, label]) => (
          <div className="metric" key={key}>
            <span className="metric-label">{label}</span>
            <span className="metric-value">{model.metrics?.[key]?.toFixed(3) ?? '—'}</span>
          </div>
        ))}
      </div>
      <div className="demo">{model.note}</div>
    </Card>
  )
}
