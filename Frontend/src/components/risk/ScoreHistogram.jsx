import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Card from '../ui/Card.jsx'
import { AXIS_STYLE } from '../../utils/chartTheme.js'
import { formatNumber } from '../../utils/formatters.js'

export default function ScoreHistogram({ data }) {
  // Almost every row scores 0-9, so a log axis keeps the small bars visible.
  // Zero is replaced by 1 because log(0) cannot be drawn; the tooltip shows the real count.
  const plotted = data.map((d) => ({ ...d, plotted: Math.max(d.count, 1) }))

  return (
    <Card title="Risk score distribution (log scale)">
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={plotted}>
          <CartesianGrid stroke="var(--color-border)" vertical={false} />
          <XAxis dataKey="bucket" {...AXIS_STYLE} />
          <YAxis scale="log" domain={[1, 'auto']} allowDataOverflow {...AXIS_STYLE} />
          <Tooltip formatter={(_, __, item) => [formatNumber(item.payload.count), 'Transactions']} />
          <Bar dataKey="plotted" fill="#2563eb" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
