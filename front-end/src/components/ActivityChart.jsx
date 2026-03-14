function ActivityChart({ data }) {
  const maxPosts = Math.max(...data.map(d => d.posts))

  const getBarHeight = (posts) => {
    return (posts / maxPosts) * 120
  }

  return (
    <div className="activity-chart-container">
      <h3>Posting Frequency</h3>
      <div className="activity-chart">
        {data.map((item, index) => (
          <div className="chart-bar-wrapper" key={index}>
            <div
              className="chart-bar"
              style={{ height: `${getBarHeight(item.posts)}px` }}
              title={`${item.posts} posts`}
            />
            <span className="chart-label">{item.day}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ActivityChart
