import React, { useState } from 'react'
import { TabNav, Tab } from './components/TabNav'
import { ConditionsView } from './views/ConditionsView'
import { MapView } from './views/MapView'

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
  const [activeTab, setActiveTab] = useState<Tab>('conditions')

  return (
    <div className="app">
      <div className="header">
        <h1 className="title">Arc Raiders</h1>
        <TabNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      {activeTab === 'conditions' ? <ConditionsView /> : <MapView />}
    </div>
  )
}
