import React, { useState, useEffect, useCallback } from 'react'
import { ConditionRow } from './components/ConditionRow'
import { StatusBar } from './components/StatusBar'
import { useNow } from './hooks/useNow'

interface Condition {
  name: string
  map: string
  startTime: number
  endTime: number
}

interface ArcApi {
  getConditions: () => Promise<{ conditions: Condition[]; lastUpdated: number | null }>
  refresh: () => Promise<{ conditions: Condition[]; lastUpdated: number | null }>
  onUpdate: (cb: (p: { conditions: Condition[]; lastUpdated: number | null }) => void) => () => void
  onError: (cb: (msg: string) => void) => () => void
}

declare global {
  interface Window {
    arcApi: ArcApi
  }
}

export default function App(): React.ReactElement {
  const [conditions, setConditions] = useState<Condition[]>([])
  const [lastUpdated, setLastUpdated] = useState<number | null>(null)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const now = useNow()

  useEffect(() => {
    window.arcApi.getConditions().then(({ conditions: c, lastUpdated: lu }) => {
      setConditions(c)
      setLastUpdated(lu)
    })

    const offUpdate = window.arcApi.onUpdate(({ conditions: c, lastUpdated: lu }) => {
      setConditions(c)
      setLastUpdated(lu)
      setError(null)
    })
    const offError = window.arcApi.onError((msg) => setError(msg))
    return () => { offUpdate(); offError() }
  }, [])

  const handleRefresh = useCallback(async () => {
    setRefreshing(true)
    setError(null)
    try {
      const { conditions: c, lastUpdated: lu } = await window.arcApi.refresh()
      setConditions(c)
      setLastUpdated(lu)
    } catch (e) {
      setError(String(e))
    } finally {
      setRefreshing(false)
    }
  }, [])

  const active = conditions.filter((c) => c.startTime <= now && c.endTime > now)
  const upcoming = conditions.filter((c) => c.startTime > now)

  return (
    <div className="app">
      <div className="header">
        <h1 className="title">Arc Raiders</h1>
        <span className="subtitle">Map Conditions</span>
      </div>

      <div className="content">
        <section>
          <div className="section-header">
            <span className="section-dot active-dot" />
            Active Now
            {active.length > 0 && <span className="section-count">{active.length}</span>}
          </div>
          {active.length === 0 ? (
            <div className="empty-state">{lastUpdated ? 'No active conditions' : 'Loading…'}</div>
          ) : (
            <div className="condition-list">
              {active.map((c, i) => (
                <ConditionRow
                  key={`${c.name}-${c.startTime}-${i}`}
                  name={c.name}
                  map={c.map}
                  timeMs={c.endTime - now}
                  isActive
                />
              ))}
            </div>
          )}
        </section>

        <section>
          <div className="section-header">
            <span className="section-dot upcoming-dot" />
            Coming Up
            {upcoming.length > 0 && <span className="section-count">{upcoming.length}</span>}
          </div>
          {upcoming.length === 0 ? (
            <div className="empty-state">{lastUpdated ? 'No upcoming conditions' : 'Loading…'}</div>
          ) : (
            <div className="condition-list">
              {upcoming.slice(0, 10).map((c, i) => (
                <ConditionRow
                  key={`${c.name}-${c.startTime}-${i}`}
                  name={c.name}
                  map={c.map}
                  timeMs={c.startTime - now}
                  isActive={false}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      <StatusBar
        lastUpdated={lastUpdated}
        refreshing={refreshing}
        error={error}
        onRefresh={handleRefresh}
      />
    </div>
  )
}
