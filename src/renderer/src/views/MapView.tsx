import React, { useState } from 'react'
import { MAPS, PoiCategory, ORDERED_CATEGORIES } from '../data/maps'
import { InteractiveMap } from '../components/InteractiveMap'
import { FilterPanel } from '../components/FilterPanel'

const ALL_CATEGORIES = new Set<PoiCategory>(ORDERED_CATEGORIES)

export function MapView(): React.ReactElement {
  const [selectedMapId, setSelectedMapId] = useState(MAPS[0].id)
  const [activeCategories, setActiveCategories] = useState<Set<PoiCategory>>(new Set(ALL_CATEGORIES))

  const selectedMap = MAPS.find((m) => m.id === selectedMapId) ?? MAPS[0]
  const filteredPois = selectedMap.pois.filter((p) => activeCategories.has(p.category))

  return (
    <div className="map-view">
      <div className="map-controls">
        <select
          className="map-select"
          value={selectedMapId}
          onChange={(e) => setSelectedMapId(e.target.value)}
        >
          {MAPS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
        <FilterPanel active={activeCategories} onChange={setActiveCategories} />
      </div>

      <InteractiveMap
        imageUrl={selectedMap.imageUrl}
        mapName={selectedMap.name}
        pois={filteredPois}
      />
    </div>
  )
}
