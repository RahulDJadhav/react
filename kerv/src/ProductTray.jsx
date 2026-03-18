import React, { useMemo } from 'react'

function openShopLink(url) {
  if (!url) return
  window.open(url, '_blank', 'noopener,noreferrer')
}

const ProductTray = ({ items, title = 'Products', variant = 'side' }) => {
  const visibleItems = useMemo(() => (items ?? []).filter(Boolean), [items])

  if (!visibleItems.length) return null

  return (
    <aside className={`productTray ${variant === 'overlay' ? 'isOverlay' : 'isSide'}`} aria-label={title}>
      <div className="productTrayHeader">{title}</div>
      <div className="productTrayList">
        {visibleItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className="productTrayItem"
            onClick={() => openShopLink(item.shopUrl)}
            title={item.label}
          >
            {item.imageUrl ? (
              <img className="productTrayImg" src={item.imageUrl} alt="" loading="lazy" decoding="async" />
            ) : (
              <span
                className="productTrayImg productTrayImgFallback"
                aria-hidden="true"
                style={{ borderColor: item.color ?? '#ff2d2d' }}
              />
            )}
            <span className="productTrayText">
              <span className="productTrayLabel">{item.label}</span>
              <span className="productTraySub">Tap to open</span>
            </span>
          </button>
        ))}
      </div>
    </aside>
  )
}

export default ProductTray
