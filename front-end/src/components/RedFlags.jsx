function RedFlags({ flags }) {
  const getIcon = (severity) => {
    return severity === 'high' ? '&#9888;' : '&#9888;'
  }

  return (
    <div className="red-flags-container">
      <h3>Detected Red Flags</h3>
      <div className="red-flags-list">
        {flags.map((flag) => (
          <div className="red-flag-item" key={flag.id}>
            <div className="red-flag-content">
              <div
                className={`red-flag-icon ${flag.severity}`}
                dangerouslySetInnerHTML={{ __html: getIcon(flag.severity) }}
              />
              <span className="red-flag-text">{flag.text}</span>
            </div>
            <span className={`severity-badge ${flag.severity}`}>
              {flag.severity}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RedFlags
