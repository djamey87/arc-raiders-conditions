import React from 'react'

export type Tab = 'conditions' | 'maps'

interface Props {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

export function TabNav({ activeTab, onTabChange }: Props): React.ReactElement {
  return (
    <nav className="tab-nav">
      <button
        className={`tab-btn ${activeTab === 'conditions' ? 'tab-btn--active' : ''}`}
        onClick={() => onTabChange('conditions')}
      >
        Conditions
      </button>
      <button
        className={`tab-btn ${activeTab === 'maps' ? 'tab-btn--active' : ''}`}
        onClick={() => onTabChange('maps')}
      >
        Maps
      </button>
    </nav>
  )
}
