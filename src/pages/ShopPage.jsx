import { useState, useMemo } from 'react'
import { PRODUCTS, CATEGORIES, GENDERS, COLORS, FABRICS } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'

const PRICE_PRESETS = [
  { label: 'Under $50',   min: 0,   max: 50   },
  { label: '$50 – $100',  min: 50,  max: 100  },
  { label: '$100 – $150', min: 100, max: 150  },
  { label: '$150+',       min: 150, max: 9999 },
]

function FacetSection({ title, isOpen, onToggle, hasActive, children }) {
  return (
    <div className="facet-section">
      <button className="facet-section-head" onClick={onToggle}>
        <span className="facet-section-title">
          {title}
          {hasActive && <span className="facet-active-dot" />}
        </span>
        <svg
          className="facet-chevron"
          width="14" height="14" viewBox="0 0 14 14" fill="none"
          style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
        >
          <polyline points="2,4 7,10 12,4" stroke="currentColor" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {isOpen && (
        <div className="facet-section-body">
          {children}
        </div>
      )}
    </div>
  )
}

function CheckboxRow({ label, checked, onClick }) {
  return (
    <div className="cb-row" onClick={onClick}>
      <span className={`cb-box${checked ? ' cb-checked' : ''}`}>
        {checked && (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <polyline points="1.5,5 4,7.5 8.5,2.5" stroke="#fff"
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <span className="cb-label">{label}</span>
    </div>
  )
}

export default function ShopPage({ filters, setFilters, onOpenProduct, onQuickAdd }) {
  const [search, setSearch] = useState('')

  // Multi-select: store sets for each facet
  const [selected, setSelected] = useState({
    category: new Set(),
    gender: new Set(),
    fabric: new Set(),
    color: new Set(),
    price: new Set(),
  })

  const [openGroups, setOpenGroups] = useState({
    category: true, gender: false, fabric: false, color: false, price: false,
  })

  const toggleGroup = (key) =>
    setOpenGroups(prev => ({ ...prev, [key]: !prev[key] }))

  const toggleSelected = (facet, value) => {
    setSelected(prev => {
      const next = new Set(prev[facet])
      if (next.has(value)) next.delete(value)
      else next.add(value)
      return { ...prev, [facet]: next }
    })
  }

  const totalActive = Object.values(selected).reduce((n, s) => n + s.size, 0)

  const clearFilters = () => {
    setSelected({ category: new Set(), gender: new Set(), fabric: new Set(), color: new Set(), price: new Set() })
    setSearch('')
  }

  const filtered = useMemo(() => {
    return PRODUCTS.filter(p => {
      if (selected.category.size > 0 && !selected.category.has(p.category)) return false
      if (selected.gender.size   > 0 && !selected.gender.has(p.gender))     return false
      if (selected.fabric.size   > 0 && !selected.fabric.has(p.fabric))     return false
      if (selected.color.size    > 0 && !selected.color.has(p.color))       return false
      if (selected.price.size    > 0) {
        const match = PRICE_PRESETS.filter(pr => selected.price.has(pr.label))
        if (!match.some(pr => p.price >= pr.min && p.price <= pr.max)) return false
      }
      if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [selected, search])

  return (
    <div className="page active">
      <div className="page-header">
        <h1>Full Collection</h1>
      </div>

      <div className="shop-layout">
        {/* ── SIDEBAR ── */}
        <aside className="sidebar">
          <div className="sidebar-head">
            <span className="sidebar-title">
              Filters
              {totalActive > 0 && <span className="filter-count">{totalActive}</span>}
            </span>
            {totalActive > 0 && (
              <button className="clear-filters-btn" onClick={clearFilters}>Clear all</button>
            )}
          </div>

          <FacetSection title="Category" isOpen={openGroups.category}
            onToggle={() => toggleGroup('category')} hasActive={selected.category.size > 0}>
            {CATEGORIES.filter(o => o !== 'All').map(o => (
              <CheckboxRow key={o} label={o}
                checked={selected.category.has(o)}
                onClick={() => toggleSelected('category', o)} />
            ))}
          </FacetSection>

          <FacetSection title="Gender" isOpen={openGroups.gender}
            onToggle={() => toggleGroup('gender')} hasActive={selected.gender.size > 0}>
            {GENDERS.filter(o => o !== 'All').map(o => (
              <CheckboxRow key={o} label={o}
                checked={selected.gender.has(o)}
                onClick={() => toggleSelected('gender', o)} />
            ))}
          </FacetSection>

          <FacetSection title="Fabric" isOpen={openGroups.fabric}
            onToggle={() => toggleGroup('fabric')} hasActive={selected.fabric.size > 0}>
            {FABRICS.filter(o => o !== 'All').map(o => (
              <CheckboxRow key={o} label={o}
                checked={selected.fabric.has(o)}
                onClick={() => toggleSelected('fabric', o)} />
            ))}
          </FacetSection>

          <FacetSection title="Color" isOpen={openGroups.color}
            onToggle={() => toggleGroup('color')} hasActive={selected.color.size > 0}>
            {COLORS.filter(o => o !== 'All').map(o => (
              <CheckboxRow key={o} label={o}
                checked={selected.color.has(o)}
                onClick={() => toggleSelected('color', o)} />
            ))}
          </FacetSection>

          <FacetSection title="Price" isOpen={openGroups.price}
            onToggle={() => toggleGroup('price')} hasActive={selected.price.size > 0}>
            {PRICE_PRESETS.map(preset => (
              <CheckboxRow key={preset.label} label={preset.label}
                checked={selected.price.has(preset.label)}
                onClick={() => toggleSelected('price', preset.label)} />
            ))}
          </FacetSection>
        </aside>

        {/* ── PRODUCT GRID ── */}
        <div>
          <div className="search-wrap">
            <span className="search-icon">
              <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </span>
            <input
              className="search-bar" type="text" placeholder="Search products..."
              value={search} onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="results-bar">
            <span className="results-count">
              {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
            </span>
            {totalActive > 0 && (
              <button className="clear-filters-btn" onClick={clearFilters}>Clear All</button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="no-results">
              <h3>No products found</h3>
              <p>Try broadening your filters or search.</p>
              <button className="btn btn-coral" style={{ marginTop: '1rem' }} onClick={clearFilters}>
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filtered.map(p => (
                <ProductCard key={p.id} product={p} onOpen={onOpenProduct} onQuickAdd={onQuickAdd} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
