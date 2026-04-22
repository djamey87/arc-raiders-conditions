import React from 'react'
import { PoiCategory, CATEGORY_COLOURS, CATEGORY_LABELS, ORDERED_CATEGORIES } from '../data/maps'

interface Props {
  active: Set<PoiCategory>
  onChange: (next: Set<PoiCategory>) => void
}

export function FilterPanel({ active, onChange }: Props): React.ReactElement {
  const toggle = (cat: PoiCategory): void => {
    const next = new Set(active)
    if (next.has(cat)) {
      next.delete(cat)
    } else {
      next.add(cat)
    }
    onChange(next)
  }

  return (
    <div className="filter-panel">
      {ORDERED_CATEGORIES.map((cat) => {
        const on = active.has(cat)
        return (
          <button
            key={cat}
            className={`filter-btn ${on ? 'filter-btn--on' : ''}`}
            style={{ '--cat-colour': CATEGORY_COLOURS[cat] } as React.CSSProperties}
            onClick={() => toggle(cat)}
          >
            <span className="filter-dot" />
            {CATEGORY_LABELS[cat]}
          </button>
        )
      })}
    </div>
  )
}
