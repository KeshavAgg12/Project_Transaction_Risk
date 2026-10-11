import './ConfusionMatrix.css'
import Card from '../ui/Card.jsx'
import { formatNumber } from '../../utils/formatters.js'

// matrix is [[true negative, false positive], [false negative, true positive]]
export default function ConfusionMatrix({ matrix }) {
  if (!matrix) return null
  const [[tn, fp], [fn, tp]] = matrix
  const cells = [
    ['True negative', tn, 'good'], ['False positive', fp, 'bad'],
    ['False negative', fn, 'bad'], ['True positive', tp, 'good'],
  ]

  return (
    <Card title="Confusion matrix">
      <div className="matrix">
        <span />
        <span className="matrix-head">Predicted normal</span>
        <span className="matrix-head">Predicted fraud</span>
        <span className="matrix-side">Actual normal</span>
        {cells.slice(0, 2).map(([label, value, tone]) => <Cell key={label} label={label} value={value} tone={tone} />)}
        <span className="matrix-side">Actual fraud</span>
        {cells.slice(2).map(([label, value, tone]) => <Cell key={label} label={label} value={value} tone={tone} />)}
      </div>
    </Card>
  )
}

function Cell({ label, value, tone }) {
  return (
    <div className={`matrix-cell ${tone}`}>
      <b>{formatNumber(value)}</b>
      <small>{label}</small>
    </div>
  )
}
