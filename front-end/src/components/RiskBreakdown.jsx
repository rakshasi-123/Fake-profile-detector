function RiskBreakdown({ breakdown }) {
  const getColorClass = (value) => {
    if (value <= 30) return 'green'
    if (value <= 50) return 'yellow'
    if (value <= 70) return 'orange'
    return 'red'
  }

  const items = [
    { label: 'Profile Completeness', value: breakdown.profileCompleteness, suffix: '%' },
    { label: 'Activity Pattern', value: breakdown.activityPattern, suffix: '/100' },
    { label: 'Network Analysis', value: breakdown.networkAnalysis, suffix: '/100' },
    { label: 'Content Quality', value: breakdown.contentQuality, suffix: '/100' },
    { label: 'Bot Probability', value: breakdown.botProbability, suffix: '%' }
  ]

  return (
    <div className="risk-breakdown-container">
      <h3>Risk Breakdown</h3>
      <div className="breakdown-items">
        {items.map((item, index) => (
          <div className="breakdown-item" key={index}>
            <div className="breakdown-header">
              <span className="breakdown-label">{item.label}</span>
              <span className="breakdown-value">{item.value}{item.suffix}</span>
            </div>
            <div className="breakdown-bar">
              <div
                className={`breakdown-progress ${getColorClass(item.value)}`}
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RiskBreakdown
