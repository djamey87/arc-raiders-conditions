import React, { useState, useRef } from 'react'
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch'
import { POI, CATEGORY_COLOURS } from '../data/maps'

interface Props {
  imageUrl: string | null
  mapName: string
  pois: POI[]
}

interface TooltipState {
  poi: POI
  x: number
  y: number
}

export function InteractiveMap({ imageUrl, mapName, pois }: Props): React.ReactElement {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null)
  const [hoverCoords, setHoverCoords] = useState<{ x: number; y: number } | null>(null)
  const imageContainerRef = useRef<HTMLDivElement>(null)

  function handleContainerMouseMove(e: React.MouseEvent): void {
    if (!imageContainerRef.current) return
    const rect = imageContainerRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    if (x >= 0 && x <= 1 && y >= 0 && y <= 1) {
      setHoverCoords({ x: Math.round(x * 1000) / 1000, y: Math.round(y * 1000) / 1000 })
    } else {
      setHoverCoords(null)
    }
  }

  if (!imageUrl) {
    return (
      <div className="map-no-image">
        <span className="map-no-image-label">Map image unavailable for {mapName}</span>
        <div className="map-poi-list">
          {pois.map((poi) => (
            <div key={poi.id} className="map-poi-list-item">
              <span
                className="map-poi-list-dot"
                style={{ background: CATEGORY_COLOURS[poi.category] }}
              />
              <span>{poi.name}</span>
              {poi.description && <span className="map-poi-list-desc">{poi.description}</span>}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="map-viewport">
      <TransformWrapper
        minScale={0.5}
        maxScale={4}
        initialScale={1}
        limitToBounds={false}
        doubleClick={{ mode: 'reset' }}
      >
        <TransformComponent
          wrapperClass="map-transform-wrapper"
          contentClass="map-transform-content"
        >
          <div
            className="map-image-container"
            ref={imageContainerRef}
            onMouseMove={handleContainerMouseMove}
            onMouseLeave={() => setHoverCoords(null)}
          >
            <img
              src={imageUrl}
              alt={mapName}
              className="map-image"
              draggable={false}
            />
            {/* POI overlay — absolutely covers the image */}
            <div className="map-poi-overlay">
              {pois.map((poi) => (
                <div
                  key={poi.id}
                  className="map-poi-wrapper"
                  style={{ left: `${poi.x * 100}%`, top: `${poi.y * 100}%` }}
                  onMouseEnter={(e) => {
                    setTooltip({ poi, x: e.clientX, y: e.clientY })
                  }}
                  onMouseLeave={() => setTooltip(null)}
                >
                  <div
                    className="map-poi-dot"
                    style={{ background: CATEGORY_COLOURS[poi.category] }}
                  />
                </div>
              ))}
            </div>
          </div>
        </TransformComponent>
      </TransformWrapper>

      {tooltip && (
        <div
          className="map-tooltip"
          style={{ left: tooltip.x + 12, top: tooltip.y - 8 }}
        >
          <div className="map-tooltip-name">{tooltip.poi.name}</div>
          {tooltip.poi.description && (
            <div className="map-tooltip-desc">{tooltip.poi.description}</div>
          )}
        </div>
      )}

      {hoverCoords && (
        <div className="map-coords">
          x: {hoverCoords.x.toFixed(3)} · y: {hoverCoords.y.toFixed(3)}
        </div>
      )}
      <div className="map-hint">Scroll to zoom · Drag to pan · Double-click to reset</div>
    </div>
  )
}
