import { useState } from 'react'
import MetricCards from './MetricCards'
import ProfileInput from './ProfileInput'
import QuickStats from './QuickStats'
import RiskMeter from './RiskMeter'
import RiskBreakdown from './RiskBreakdown'
import RedFlags from './RedFlags'
import ActivityChart from './ActivityChart'
import { dashboardMetrics, activityData } from '../data/mockData'
import '../styles/Dashboard.css'

function Dashboard() {
  const [analysisResult, setAnalysisResult] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [error, setError] = useState(null)

  const handleAnalyze = async (profileData) => {
    setIsAnalyzing(true)
    setError(null)
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileData),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Analysis failed')
      }
      const data = await res.json()
      setAnalysisResult(data)
    } catch (err) {
      setError(err.message)
      setAnalysisResult(null)
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Fake Profile Detector</h1>
        <p>Social Media Security Dashboard</p>
      </header>

      <div className="dashboard-grid">
        <MetricCards metrics={dashboardMetrics} />

        <ProfileInput onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />

        {error && (
          <div style={{ padding: '1rem', background: '#fee', borderRadius: '8px', color: '#c00', textAlign: 'center' }}>
            {error}
          </div>
        )}

        {analysisResult ? (
          <>
            <QuickStats stats={analysisResult.stats} />

            <div className="analysis-section">
              <RiskMeter
                score={analysisResult.riskScore}
                level={analysisResult.riskLevel}
              />
              <RiskBreakdown breakdown={analysisResult.breakdown} />
            </div>

            <div className="bottom-section">
              <RedFlags flags={analysisResult.redFlags} />
              <ActivityChart data={activityData} />
            </div>
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">&#128269;</div>
            <h3>No Profile Analyzed</h3>
            <p>Enter profile details above and click "Analyze Profile" to get started</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
