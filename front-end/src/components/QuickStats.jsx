function QuickStats({ stats }) {
  const statItems = [
    {
      icon: '&#128101;',
      label: 'Followers',
      value: (stats.followers || 0).toLocaleString()
    },
    {
      icon: '&#128100;',
      label: 'Following',
      value: (stats.following || 0).toLocaleString()
    },
    {
      icon: '&#128196;',
      label: 'Posts',
      value: stats.posts || 0
    },
    {
      icon: '&#128197;',
      label: 'Account Age',
      value: stats.accountAge != null ? `${stats.accountAge} days` : 'N/A'
    }
  ]

  return (
    <div className="quick-stats">
      {statItems.map((stat, index) => (
        <div className="quick-stat-card" key={index}>
          <div
            className="quick-stat-icon"
            dangerouslySetInnerHTML={{ __html: stat.icon }}
          />
          <div className="quick-stat-info">
            <h4>{stat.label}</h4>
            <p>{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default QuickStats
