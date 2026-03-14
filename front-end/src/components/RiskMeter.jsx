function RiskMeter({ score, level }) {
  const getColor = (score) => {
    if (score <= 30) return '#22c55e'
    if (score <= 60) return '#eab308'
    if (score <= 80) return '#f97316'
    return '#ef4444'
  }

  const getLevelClass = (level) => {
    return level.toLowerCase()
  }

  const meterColor = getColor(score)

  return (
    <div className="risk-meter-container">
      <h3>Overall Risk Score</h3>
      <div className="risk-meter">
        <div
          className="risk-meter-circle"
          style={{ '--progress': score, '--meter-color': meterColor }}
        >
          <div className="risk-meter-inner">
            <span className="risk-meter-score">{score}</span>
            <span className="risk-meter-label">out of 100</span>
          </div>
        </div>
      </div>
      <span className={`risk-level-badge ${getLevelClass(level)}`}>
        {level} Risk
      </span>
    </div>
  )
}

export default RiskMeter
