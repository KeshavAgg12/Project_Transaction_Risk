import './Pipeline.css'
import { useState } from 'react'
import ErrorState from '../components/ui/ErrorState.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import Skeleton from '../components/ui/Skeleton.jsx'
import NodeDetails from '../components/pipeline/NodeDetails.jsx'
import PipelineFlow from '../components/pipeline/PipelineFlow.jsx'
import RunHistory from '../components/pipeline/RunHistory.jsx'
import RunSummary from '../components/pipeline/RunSummary.jsx'
import { useAsync } from '../hooks/useAsync.js'
import { getPipelineStatus } from '../services/pipelineService.js'

export default function Pipeline() {
  const { data, loading, error } = useAsync(getPipelineStatus)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const run = data?.latest_run

  return (
    <>
      <PageHeader title="Pipeline" subtitle="Latest pipeline run and its stages." />
      {loading && <Skeleton rows={8} />}
      {error && <ErrorState message={error} />}
      {data && !run && (
        <p className="sub">No pipeline runs saved yet. Run <code>python pipeline.py --load-db</code> in the pipeline folder.</p>
      )}
      {run && (
        <>
          <div className="grid two">
            <PipelineFlow nodes={run.stages} selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
            <div className="stack">
              <NodeDetails node={run.stages[selectedIndex]} />
              <RunSummary run={run} />
            </div>
          </div>
          <RunHistory runs={data.history} />
        </>
      )}
    </>
  )
}
