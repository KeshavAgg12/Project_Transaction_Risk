import './BarList.css'

// Generic horizontal bars: items = [{ label, value, text }]
export default function BarList({ items }) {
  const largest = Math.max(...items.map((item) => item.value), 0.0001)

  return (
    <div>
      {items.map((item) => (
        <div className="bar-row" key={item.label}>
          <span className="bar-label">{item.label.replaceAll('_', ' ')}</span>
          <span className="bar-track"><i style={{ width: `${(item.value / largest) * 100}%` }} /></span>
          <span className="bar-text">{item.text}</span>
        </div>
      ))}
    </div>
  )
}
