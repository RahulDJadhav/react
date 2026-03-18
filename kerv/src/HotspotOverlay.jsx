import React, { useMemo } from 'react'

function clamp01(value) {
  return Math.min(1, Math.max(0, value))
}

function openShopLink(url) {
  window.open(url, '_blank', 'noopener,noreferrer')
}

const HotspotOverlay = ({ hotspots }) => {
  const normalizedHotspots = useMemo(() => {
    return (hotspots ?? []).map((h) => ({
      ...h,
      bbox: {
        x: clamp01(h.bbox?.x ?? 0),
        y: clamp01(h.bbox?.y ?? 0),
        w: clamp01(h.bbox?.w ?? 0),
        h: clamp01(h.bbox?.h ?? 0),
      },
      color: h.color ?? '#ff2d2d',
      imageUrl: h.imageUrl ?? h.thumbnailUrl ?? null,
    }))
  }, [hotspots])

  return (
    <div className="hotspotOverlayRoot">
      {(normalizedHotspots ?? []).map((hotspot) => (
        <button
          key={hotspot.id}
          type="button"
          className="hotspotClickTarget"
          style={{
            left: `${hotspot.bbox.x * 100}%`,
            top: `${hotspot.bbox.y * 100}%`,
            width: `${hotspot.bbox.w * 100}%`,
            height: `${hotspot.bbox.h * 100}%`,
            '--hotspotColor': hotspot.color,
          }}
          onClick={() => openShopLink(hotspot.shopUrl)}
          title={hotspot.label}
          aria-label={`Shop: ${hotspot.label}`}
        >
          <span className="hotspotBadge" aria-hidden="true">
            {hotspot.imageUrl ? (
              <img
                className="hotspotBadgeImg"
                src={hotspot.imageUrl}
                alt=""
                loading="lazy"
                decoding="async"
              />
            ) : null}
            <span className="hotspotBadgeText">{hotspot.label}</span>
          </span>
        </button>
      ))}
    </div>
  )
}

export default HotspotOverlay
