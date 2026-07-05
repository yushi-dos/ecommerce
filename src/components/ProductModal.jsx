import { useState, useEffect } from 'react'

export default function ProductModal({ product, onClose, onAdd }) {
  const [size, setSize] = useState(product?.size?.[0] || '')

  useEffect(() => {
    if (product) setSize(product.size[0])
  }, [product])

  if (!product) return null

  const tagBg = product.tag === 'SALE' ? '#FF6244' : product.tag === 'NEW' ? '#2B2420' : '#3D3128'
  const tagColor = product.tag === 'BEST-SELLER' ? '#FFE5BF' : '#fff'

  return (
    <div className="modal-overlay open" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal-box">
        <button className="modal-close-btn" onClick={onClose}>
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <img className="modal-img" src={product.img} alt={product.name} />
        <div className="modal-content">
          {product.tag && (
            <div className="modal-tag-div" style={{ background: tagBg, color: tagColor }}>
              {product.tag}
            </div>
          )}
          <div className="modal-name">{product.name}</div>
          <div className="modal-price-row">
            <div className="modal-price">${product.price.toFixed(2)}</div>
            {product.originalPrice && (
              <div className="modal-price-was">${product.originalPrice.toFixed(2)}</div>
            )}
          </div>
          <p className="modal-desc">{product.desc}</p>
          <div className="modal-size-label">Select a Size</div>
          <div className="size-chips">
            {product.size.map(s => (
              <button
                key={s}
                className={`size-chip${s === size ? ' size-chip-active' : ''}`}
                onClick={() => setSize(s)}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="modal-fabric-div">
            Fabric: <span>{product.fabric}</span>
          </div>
          <button className="btn btn-coral btn-full" onClick={() => { onAdd(product, size); onClose() }}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}
