function MetricCards({ metrics }) {
  const cards = [
    {
      icon: '&#128202;',
      iconClass: 'blue',
      value: metrics.profilesAnalyzed.toLocaleString(),
      label: 'Profiles Analyzed',
      trend: '+12%',
      trendDir: 'up'
    },
    {
      icon: '&#9888;',
      iconClass: 'red',
      value: metrics.threatsDetected,
      label: 'Threats Detected',
      trend: '-5%',
      trendDir: 'down'
    },
    {
      icon: '&#9989;',
      iconClass: 'green',
      value: metrics.safeProfiles.toLocaleString(),
      label: 'Safe Profiles',
      trend: '+8%',
      trendDir: 'up'
    },
    {
      icon: '&#128200;',
      iconClass: 'yellow',
      value: metrics.avgRiskScore,
      label: 'Avg Risk Score',
      trend: '-3%',
      trendDir: 'down'
    }
  ]

  return (
    <div className="metric-cards">
      {cards.map((card, index) => (
        <div className="metric-card" key={index}>
          <div className="metric-card-header">
            <div
              className={`metric-card-icon ${card.iconClass}`}
              dangerouslySetInnerHTML={{ __html: card.icon }}
            />
            <span className={`metric-card-trend ${card.trendDir}`}>
              {card.trend}
            </span>
          </div>
          <div className="metric-card-value">{card.value}</div>
          <div className="metric-card-label">{card.label}</div>
        </div>
      ))}
    </div>
  )
}

export default MetricCards
