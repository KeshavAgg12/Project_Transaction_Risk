import Card from '../components/ui/Card.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import Skeleton from '../components/ui/Skeleton.jsx'
import BarList from '../components/risk/BarList.jsx'
import ConfusionMatrix from '../components/risk/ConfusionMatrix.jsx'
import ModelMetrics from '../components/risk/ModelMetrics.jsx'
import ScoreHistogram from '../components/risk/ScoreHistogram.jsx'
import { useAsync } from '../hooks/useAsync.js'
import { getRiskAnalysis } from '../services/riskAnalysisService.js'
import { formatNumber } from '../utils/formatters.js'

export default function RiskAnalysis() {
  const { data, loading, error } = useAsync(getRiskAnalysis)

  const importances = data?.feature_importances.map((f) => ({
    label: f.feature, value: f.importance, text: `${(f.importance * 100).toFixed(1)}%`,
  }))
  const rules = data?.triggered_rules.map((r) => ({
    label: r.rule, value: r.count, text: formatNumber(r.count),
  }))

  return (
    <>
      <PageHeader title="Risk Analysis" subtitle="How the model performs and where risk comes from." />
      {loading && <Skeleton rows={8} />}
      {error && <ErrorState message={error} />}
      {data && !data.model && (
        <p className="sub">No active model found. Run <code>python pipeline.py --train --load-db</code>.</p>
      )}
      {data?.model && (
        <>
          <ModelMetrics model={data.model} />
          <div className="grid two">
            <ConfusionMatrix matrix={data.model.metrics?.confusion_matrix} />
            <Card title="Feature importance"><BarList items={importances} /></Card>
          </div>
          <div className="grid two">
            <ScoreHistogram data={data.score_histogram} />
            <Card title="Triggered rules">
              {rules.length === 0 ? <p className="sub">No rules triggered.</p> : <BarList items={rules} />}
            </Card>
          </div>
        </>
      )}
    </>
  )
}
