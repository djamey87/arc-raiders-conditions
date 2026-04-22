import React from 'react'

interface Props {
  name: string
  map: string
  timeMs: number
  isActive: boolean
}

function formatDuration(ms: number): string {
  if (ms <= 0) return '0:00'
  const totalSec = Math.floor(ms / 1000)
  const hours = Math.floor(totalSec / 3600)
  const mins = Math.floor((totalSec % 3600) / 60)
  const secs = totalSec % 60
  if (hours > 0) {
    return `${hours}h ${mins}m`
  }
  return `${mins}:${String(secs).padStart(2, '0')}`
}

export function ConditionRow({ name, map, timeMs, isActive }: Props): React.ReactElement {
  const display = formatDuration(timeMs)
  return (
    <div className="condition-row">
      <span className="condition-map">{map || '—'}</span>
      <span className="condition-name">{name}</span>
      <span className={`condition-timer ${isActive ? 'timer-active' : 'timer-upcoming'}`}>
        {display}
      </span>
    </div>
  )
}
