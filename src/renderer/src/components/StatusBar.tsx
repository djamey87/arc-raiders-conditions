import React from 'react'

interface Props {
  lastUpdated: number | null
  refreshing: boolean
  error: string | null
  onRefresh: () => void
}

export function StatusBar({ lastUpdated, refreshing, error, onRefresh }: Props): React.ReactElement {
  const timeStr = lastUpdated
    ? new Date(lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : null

  return (
    <div className="status-bar">
      <span className="status-text">
        {error ? (
          <span className="status-error">{error}</span>
        ) : timeStr ? (
          `Updated ${timeStr}`
        ) : (
          'Loading...'
        )}
      </span>
      <button className="refresh-btn" onClick={onRefresh} disabled={refreshing}>
        {refreshing ? 'Refreshing…' : 'Refresh'}
      </button>
    </div>
  )
}
