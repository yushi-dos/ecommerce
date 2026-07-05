export default function ProductCard({ product, onOpen, onQuickAdd }) {
  const tagClass = product.tag === 'SALE' ? 'tag-sale' : product.tag === 'NEW' ? 'tag-new' : 'tag-best'

  return (
    <div className="product-card" onClick={() => onOpen(product)}>
      <div className="product-img-wrap">
        <img className="product-img" src={product.img} alt={product.name} loading="lazy" />
        {product.tag && <div className={`product-tag ${tagClass}`}>{product.tag}</div>}
      </div>
      <div className="product-info">
        {/* INFORM: category label helps users understand the product type at a glance */}
        <div className="product-name">{product.name}</div>
        {/* INFORM: price with original shown for sale items — transparent pricing */}
        <div className="product-prices">
          {product.originalPrice ? (
            <>
              <span className="price-now price-sale-color">${product.price.toFixed(2)}</span>
              <span className="price-was">${product.originalPrice.toFixed(2)}</span>
              <span className="price-save">
                Save ${(product.originalPrice - product.price).toFixed(2)}
              </span>
            </>
          ) : (
            <span className="price-now">${product.price.toFixed(2)}</span>
          )}
        </div>
        {/* INFORM: brief description so users understand the product before clicking */}
        <p className="product-short-desc">{product.desc}</p>
        {/* INCITE ACTION: direct "Add to Cart" without needing to open the modal */}
        <button className="add-btn" onClick={(e) => { e.stopPropagation(); onQuickAdd(product) }}>
          Add to Cart
        </button>
      </div>
    </div>
  )
}
